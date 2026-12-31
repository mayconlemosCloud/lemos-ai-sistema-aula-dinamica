import { act, renderHook } from "@testing-library/react";
import { beforeEach, expect, it } from "vitest";
import { KEYS } from "../../lib";
import { fakeServer } from "../../testing/fakeServer";
import { askProfessor, forgetOldAdvice, resetAdvice, useAdvice } from "./professorStore";

beforeEach(resetAdvice);

it("o conselho fica enquanto o progresso é o mesmo e some quando ele muda", async () => {
  localStorage.setItem(KEYS.updatedAt, "10");
  fakeServer({ "POST /api/orientacao": { motivo: "porque sim" } });
  const { result } = renderHook(useAdvice);
  await act(askProfessor);
  act(forgetOldAdvice);
  expect(result.current.orientation).toEqual({ motivo: "porque sim" });
  localStorage.setItem(KEYS.updatedAt, "11");
  act(forgetOldAdvice);
  expect(result.current).toEqual({ status: "idle" });
});
