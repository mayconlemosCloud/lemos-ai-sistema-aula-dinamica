import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LESSONS } from "../content";
import { KEYS } from "../lib";
import { openApp } from "../testing/openApp";

describe("escolher aula", () => {
  it("lista todas, por matéria, com a situação de cada uma", async () => {
    const [done, halfway] = LESSONS;
    localStorage.setItem(KEYS.lessons, JSON.stringify({ [done.id]: { feito: "d" }, [halfway.id]: { p: 3 } }));
    openApp("/aulas");
    await screen.findByRole("heading", { name: "Escolha uma aula" });
    expect(document.querySelectorAll("#todas a")).toHaveLength(LESSONS.length);
    const row = (id: string) => document.querySelector(`#todas a[href="/aula/${id}"] small`)!;
    expect(row(done.id)).toHaveTextContent("✓ feita: pode refazer");
    expect(row(done.id)).toHaveClass("feita");
    expect(row(halfway.id)).toHaveTextContent("parou no meio: continue");
    expect(row(halfway.id)).not.toHaveClass("feita");
    expect(screen.getByRole("link", { name: "‹ Hoje" })).toHaveAttribute("href", "/");
  });
});
