import { useCallback, useEffect, useRef, useState } from "react";
import { loadPlan, type PlanResult } from "../../lib";
import { forgetOldAdvice } from "./professorStore";

/** O plano do dia. `reload` pede de novo; só a resposta do último pedido vale. */
export function usePlan() {
  const [plan, setPlan] = useState<PlanResult>();
  const latest = useRef(0);
  const reload = useCallback(() => {
    const request = ++latest.current;
    void loadPlan().then(result => {
      if (request !== latest.current) return;
      forgetOldAdvice();
      setPlan(result);
    });
  }, []);
  useEffect(reload, [reload]);
  return { plan, reload };
}
