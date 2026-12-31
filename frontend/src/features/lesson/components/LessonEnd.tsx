import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { Drawing, RichText } from "../../../components";
import type { Lesson, Scene } from "../../../content";
import { paths } from "../../../lib";
import { useStepFocus } from "../hooks/useStepFocus";
import { endTitle, scoreLine, sourcesNote } from "../logic/finish";
import type { Mode } from "../logic/types";
import { BodyLook } from "./BodyLook";

export interface Ending {
  lesson: Lesson;
  scene: Scene;
  mode: Mode;
  correct: number;
  total: number;
  wrong: number;
  extras: number;
  phrase: ReactNode;
  failed: boolean;
  next?: Lesson;
}

function Sources({ lesson }: { lesson: Lesson }) {
  return (
    <details className="fontes">
      <summary>De onde veio esta aula</summary>
      <ul>
        {lesson.fontes.map(([name, url]) => (
          <li key={url + name}>
            <a href={url} target="_blank" rel="noopener">
              <RichText html={name} />
            </a>
          </li>
        ))}
      </ul>
      <RichText as="p" html={sourcesNote(lesson)} />
    </details>
  );
}

export function LessonEnd({ ending, onRetry }: { ending: Ending; onRetry: () => void }) {
  const { lesson, scene, mode, next } = ending;
  const review = mode !== "aula";
  const more = !review && next;
  const heading = useStepFocus(true);
  const [retrying, setRetrying] = useState(false);
  return (
    <>
      <BodyLook classes={["temcena", "acabou"]} />
      <div id="passo">
        <div className="palco">
          <h1 tabIndex={-1} ref={heading}>
            {endTitle(mode)}
          </h1>
          <Drawing html={scene.capa} />
        </div>
        <div className="folha">
          <p className="txt">
            <b>{scoreLine(ending.correct, ending.total, ending.extras)}</b>
          </p>
          {!review && (
            <>
              <p className="txt">Agora você reconhece:</p>
              <div className="sei">
                {scene.sei.map(item => (
                  <RichText key={item} html={item} />
                ))}
              </div>
            </>
          )}
          <p className="txt">{ending.phrase}</p>
          {ending.failed && (
            <button
              className="leve"
              id="denovofim"
              disabled={retrying}
              onClick={() => {
                setRetrying(true);
                onRetry();
              }}
            >
              Tentar marcar de novo
            </button>
          )}
          <div className="fim">
            <Link to={paths.home}>{more ? "Terminar por hoje" : "Voltar para Hoje"}</Link>
            {more && (
              <Link className="leve" to={paths.lesson(next.id)}>
                Fazer mais uma: {next.nome}
              </Link>
            )}
            {review && ending.wrong > 0 && (
              <Link className="leve" to={paths.lesson(lesson.id)}>
                Rever a explicação
              </Link>
            )}
          </div>
          <Sources lesson={lesson} />
        </div>
      </div>
      <div className="pe" id="pe" />
    </>
  );
}
