import { useNavigate } from "react-router";
import { paths } from "../../../lib";
import { LessonShell } from "./LessonShell";

/** Aula que não existe ou treino sem questões. */
export function Unavailable({ title, message }: { title: string; message: string }) {
  const navigate = useNavigate();
  return (
    <LessonShell>
      <div id="passo">
        <h1>{title}</h1>
        <p className="txt">{message}</p>
      </div>
      <div className="pe" id="pe">
        <button onClick={() => navigate(paths.home)}>Voltar para Hoje</button>
      </div>
    </LessonShell>
  );
}
