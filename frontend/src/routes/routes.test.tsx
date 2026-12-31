import { screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { serverOff } from "../testing/fakeServer";
import { openApp } from "../testing/openApp";
import { fromOldAddress, paths, readLessonMode } from "../lib";

const arrived = () => waitFor(() => expect(document.querySelector("h1")).not.toBeNull());

beforeEach(serverOff);

describe("endereços antigos", () => {
  it.each([
    ["/checklist.html", "/"],
    ["/checklist.html#hoje", "/"],
    ["/checklist.html#aulas", "/aulas"],
    ["/checklist.html#estou", "/progresso"],
    ["/checklist.html#edital", "/edital"],
    ["/checklist.html#qualquer", "/"],
    ["/aula.html?a=rede", "/aula/rede"],
    ["/aula.html?a=rede&rever", "/aula/rede?modo=revisao"],
    ["/aula.html?a=rede&erros=p2,p9", "/aula/rede?erros=p2,p9"],
    ["/aula.html?teste=bases", "/aula/bases?teste"],
    ["/aula.html?treino", "/treino"],
    ["/aula.html?treino&c=dado.sensivel", "/treino?c=dado.sensivel"],
    ["/aula.html", "/aulas"],
  ])("%s vira %s", async (from, to) => {
    const { router } = openApp(from);
    await waitFor(() => expect(router.state.location.pathname).not.toMatch(/html$/));
    await arrived();
    const { pathname, search } = router.state.location;
    expect(pathname + search).toBe(to);
  });

  it("não deixa o parâmetro virar outro endereço", () => {
    expect(fromOldAddress("/aula.html", "?a=../x?y", "")).toBe("/aula/..%2Fx%3Fy");
  });
});

describe("rotas", () => {
  it.each([
    [paths.home, "Não consegui montar o seu plano", "Hoje", "app"],
    [paths.lessons, "Escolha uma aula", "Escolher aula", "app"],
    [paths.progress, "Como estou", "Como estou", "app"],
    [paths.syllabus, "Meu edital", "Meu edital", "app"],
  ])("abre %s", async (address, heading, title, screenName) => {
    openApp(address);
    expect(await screen.findByRole("heading", { name: heading })).toBeInTheDocument();
    expect(document.title).toBe(title);
    expect(document.body.dataset.screen).toBe(screenName);
  });

  // o que aparece na aula e no treino é testado nas features deles; aqui, só o layout
  it.each([paths.lesson("rede"), paths.training("dado.sensivel")])("abre %s no layout de aula", async address => {
    openApp(address);
    await waitFor(() => expect(document.body.dataset.screen).toBe("lesson"));
  });

  it("endereço desconhecido vai para Hoje", async () => {
    const { router } = openApp("/nada");
    await arrived();
    expect(router.state.location.pathname).toBe("/");
  });

  it.each([
    [paths.home, "Hoje"],
    [paths.lessons, "Hoje"],
    [paths.syllabus, "Meu edital"],
    [paths.progress, "Como estou"],
  ])("marca no menu a tela de %s", async (address, current) => {
    openApp(address);
    await arrived();
    const marked = screen.getAllByRole("link").filter(a => a.hasAttribute("aria-current"));
    expect(marked.map(a => a.textContent)).toEqual([current]);
  });

  it("monta e lê o modo da aula", () => {
    const address = paths.lesson("a", { review: true, mistakes: ["p2", "p9"], trial: true });
    expect(address).toBe("/aula/a?modo=revisao&erros=p2,p9&teste");
    expect(readLessonMode(address.split("?")[1])).toEqual({ review: true, mistakes: ["p2", "p9"], trial: true });
    expect(readLessonMode("")).toEqual({ review: false, mistakes: [], trial: false });
  });
});
