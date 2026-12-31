import { Outlet } from "react-router";
import { ArrowDefs } from "../components";
import { useScreen } from "./useScreen";
import "../features/lesson/lesson.css";

/** Aula e treino: a tela inteira é da página. */
export default function LessonLayout() {
  useScreen("lesson", "Aula");
  return (
    <>
      <Outlet />
      <ArrowDefs />
    </>
  );
}
