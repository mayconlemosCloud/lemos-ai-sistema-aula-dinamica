import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { EDITAL, LESSONS } from "../content";
import { KEYS, readSyllabus, STORAGE_WARNING, subjectKey } from "../lib";
import { openApp } from "../testing/openApp";
import { fakeServer } from "../testing/fakeServer";
import { openPanels } from "../features/syllabus/openPanels";

const [discipline] = EDITAL;
const [subject] = discipline.itens;
const key = subjectKey(discipline, subject);
const button = (name: "Estudei" | "Sei") => screen.getByRole("button", { name: `${name}: ${subject}`, hidden: true });
const open = async () => {
  openApp("/edital");
  await screen.findByRole("heading", { name: "Meu edital" });
};

beforeEach(() => {
  openPanels.clear();
  fakeServer({ "PUT /api/progresso": { ok: true } });
});

describe("Meu edital", () => {
  it("marca, desmarca um degrau e atualiza as contas", async () => {
    await open();
    const total = EDITAL.reduce((n, d) => n + d.itens.length, 0);
    const summary = () => document.querySelector("#geral")!;
    await userEvent.click(button("Sei"));
    expect(readSyllabus()).toEqual({ [key]: 2 });
    expect(button("Sei")).toHaveAttribute("aria-pressed", "true");
    expect(button("Estudei")).toHaveAttribute("aria-pressed", "true");
    expect(summary()).toHaveTextContent(`1 de ${total} assuntos estudados`);
    expect(summary()).toHaveTextContent("Sei: acerto questões (1)");
    expect(document.querySelector("#d0 .q")).toHaveTextContent(`1 de ${discipline.itens.length}`);
    await userEvent.click(button("Sei"));
    expect(readSyllabus()).toEqual({ [key]: 1 });
    await userEvent.click(button("Estudei"));
    expect(readSyllabus()).toEqual({});
    expect(button("Estudei")).toHaveAttribute("aria-pressed", "false");
  });

  it("relê antes de gravar: a marca de outra aba fica", async () => {
    await open();
    localStorage.setItem(KEYS.syllabus, JSON.stringify({ "outra|marca": 2 }));
    await userEvent.click(button("Estudei"));
    expect(readSyllabus()).toEqual({ "outra|marca": 2, [key]: 1 });
  });

  it("o degrau parte do que outra aba marcou neste mesmo assunto", async () => {
    await open();
    localStorage.setItem(KEYS.syllabus, JSON.stringify({ [key]: 2 }));
    await userEvent.click(button("Sei")); // já estava em Sei: desce um degrau
    expect(readSyllabus()).toEqual({ [key]: 1 });
  });

  it("navegador que não guarda: avisa e a marca vale enquanto a tela está aberta", async () => {
    await open();
    expect(screen.queryByText(STORAGE_WARNING)).toBeNull();
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("cheio");
    });
    await userEvent.click(button("Estudei"));
    expect(button("Estudei")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(STORAGE_WARNING)).toBeInTheDocument();
    await userEvent.click(button("Sei"));
    expect(button("Sei")).toHaveAttribute("aria-pressed", "true");
  });

  it("separa as básicas das de TI e liga o assunto à aula dele", async () => {
    await open();
    expect(screen.getByRole("heading", { name: "Básicas: 50 questões" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "De TI: 70 questões" })).toBeInTheDocument();
    expect(document.querySelectorAll("#lista details")).toHaveLength(EDITAL.length);
    const [lesson] = LESSONS;
    const links = [...document.querySelectorAll(`#lista li a[href="/aula/${lesson.id}"]`)];
    expect(links.length).toBeGreaterThan(0);
  });

  it("disciplina aberta continua aberta ao trocar de tela", async () => {
    const { router } = openApp("/edital");
    await screen.findByRole("heading", { name: "Meu edital" });
    await userEvent.click(document.querySelector("#d1 summary")!);
    await waitFor(() => expect(openPanels.has(1)).toBe(true));
    await router.navigate("/aulas");
    await screen.findByRole("heading", { name: "Escolha uma aula" });
    await router.navigate("/edital");
    await screen.findByRole("heading", { name: "Meu edital" });
    expect(document.querySelector("#d1")).toHaveAttribute("open");
  });
});
