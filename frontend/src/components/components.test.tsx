import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Drawing, ProgressBar, RichText, SubjectIcon } from "./index";

const sentence = (arrows: unknown) =>
  `<div class="fr" data-s='${JSON.stringify(arrows)}'><span data-k="a">um</span><span data-k="b">dois</span></div>`;
const pieces = '<svg class="d"><g></g><g></g></svg>';

describe("Drawing", () => {
  it("põe o desenho sem criar caixa no layout e numera as peças", () => {
    const { container } = render(<Drawing html={pieces} />);
    expect((container.firstChild as HTMLElement).style.display).toBe("contents");
    const svg = container.querySelector("svg")!;
    expect(svg.style.getPropertyValue("--v")).toBe("90ms");
    expect((svg.children[1] as SVGElement).style.getPropertyValue("--i")).toBe("1");
  });

  it("com className o elemento é o do chamador", () => {
    const { container } = render(<Drawing html="<p>x</p>" className="quadro" as="section" />);
    expect(container.querySelector("section.quadro p")).not.toBeNull();
    expect(container.querySelector("section")!.getAttribute("style")).toBeNull();
  });

  it("desenha as setas, redesenha só quando a largura muda e solta o resize ao sair", () => {
    const arrows = [
      ["a", "b", "quem?", "cima", "", 30],
      ["b", "a", "volta", "volta", "azul", 20],
    ];
    const { container, unmount } = render(<Drawing html={sentence(arrows)} />);
    expect(container.querySelectorAll(".fr > svg path.seta")).toHaveLength(2);
    expect(container.querySelector(".fr > svg text.azul")?.textContent).toBe("volta");
    const first = container.querySelector(".fr > svg");
    window.dispatchEvent(new Event("resize"));
    expect(container.querySelector(".fr > svg")).toBe(first);
    vi.spyOn(window, "innerWidth", "get").mockReturnValue(555);
    window.dispatchEvent(new Event("resize"));
    expect(container.querySelector(".fr > svg")).not.toBe(first);
    expect(container.querySelectorAll(".fr > svg")).toHaveLength(1);
    const removed = vi.spyOn(window, "removeEventListener");
    unmount();
    expect(removed).toHaveBeenCalledWith("resize", expect.any(Function));
  });

  it("frase sem seta não ganha svg", () => {
    const { container } = render(<Drawing html={sentence([])} />);
    expect(container.querySelector(".fr > svg")).toBeNull();
  });
});

describe("peças comuns", () => {
  it("RichText mantém a marcação das aulas", () => {
    const { container } = render(<RichText as="p" html="um <b>dois</b>" />);
    expect(container.querySelector("p b")?.textContent).toBe("dois");
  });

  it("ícone usa a cor da matéria, e cinza quando ela não tem aula", () => {
    const { container } = render(
      <>
        <SubjectIcon subject="Português" className="agora" />
        <SubjectIcon subject="Sem aula" />
      </>,
    );
    const [first, second] = container.querySelectorAll("span");
    expect(first.className).toBe("ico por agora");
    expect(first.querySelector("svg")).not.toBeNull();
    expect(second.className).toBe("ico cinza");
  });

  it("barra: sabidas e só estudadas sem contar duas vezes", () => {
    const { container } = render(<ProgressBar total={10} studied={5} known={2} />);
    const [known, studied] = container.querySelectorAll("i");
    expect(known.style.width).toBe("20%");
    expect(studied.style.width).toBe("30%");
  });
});
