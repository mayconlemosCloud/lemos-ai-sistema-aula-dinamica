import { useLocation } from "react-router";
import { SyllabusScreen } from "../features/syllabus/SyllabusScreen";

export default function SyllabusPage() {
  const state = useLocation().state as { open?: number } | null;
  return <SyllabusScreen open={state?.open} />;
}
