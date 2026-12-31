import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { ArrowDefs } from "../components";
import { paths } from "../lib";
import { useScreen } from "./useScreen";
import "../assets/styles/list.css";
import "../features/home/home.css";
import "../features/syllabus/syllabus.css";
import "../features/progress/progress.css";

const TITLES: Record<string, string> = {
  [paths.lessons]: "Escolher aula",
  [paths.progress]: "Como estou",
  [paths.syllabus]: "Meu edital",
};
const today = () => new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });

export default function AppLayout() {
  const { pathname } = useLocation();
  useScreen("app", TITLES[pathname] ?? "Hoje");
  // trocar de tela começa do alto, como quando cada uma era uma página
  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);
  const current = (...list: string[]) => (list.includes(pathname) ? "page" : undefined);

  return (
    <>
      <div className="barra-topo">
        <header>
          <b>Estudo ANPD · TI</b>
          <span>{today()}</span>
        </header>
        <nav aria-label="Telas">
          <Link to={paths.home} aria-current={current(paths.home, paths.lessons)}>
            Hoje
          </Link>
          <Link to={paths.syllabus} aria-current={current(paths.syllabus)}>
            Meu edital
          </Link>
          <Link to={paths.progress} aria-current={current(paths.progress)}>
            Como estou
          </Link>
        </nav>
      </div>
      <main>
        <Outlet />
      </main>
      <ArrowDefs />
    </>
  );
}
