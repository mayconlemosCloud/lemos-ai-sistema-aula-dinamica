import { Navigate, type RouteObject } from "react-router";
import AppLayout from "./AppLayout";
import LessonLayout from "./LessonLayout";
import OldAddress from "./OldAddress";
import { paths } from "../lib";

/** Cada tela é baixada só quando aberta. */
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({
  Component: (await load()).default,
});

export const routes: RouteObject[] = [
  {
    Component: AppLayout,
    HydrateFallback: () => null,
    children: [
      { path: "/", lazy: page(() => import("./HomePage")) },
      { path: "/aulas", lazy: page(() => import("./LessonsPage")) },
      { path: "/progresso", lazy: page(() => import("./ProgressPage")) },
      { path: "/edital", lazy: page(() => import("./SyllabusPage")) },
    ],
  },
  {
    Component: LessonLayout,
    HydrateFallback: () => null,
    children: [
      { path: "/aula/:id", lazy: page(() => import("./LessonPage")) },
      { path: "/treino", lazy: page(() => import("./TrainingPage")) },
    ],
  },
  { path: "/checklist.html", Component: OldAddress },
  { path: "/aula.html", Component: OldAddress },
  { path: "*", element: <Navigate to={paths.home} replace /> },
];
