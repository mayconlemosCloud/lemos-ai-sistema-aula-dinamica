/** Barra do edital: a parte sabida (.s) e, na sequência, a só estudada (.e). `studied` inclui as sabidas. */
export function ProgressBar({ total, studied, known }: { total: number; studied: number; known: number }) {
  return (
    <div className="barra">
      <i className="s" style={{ width: `${(100 * known) / total}%` }} />
      <i className="e" style={{ width: `${(100 * (studied - known)) / total}%` }} />
    </div>
  );
}
