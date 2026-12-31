/** Botão de "outro jeito", com o ícone de voltar a tentar. */
export function SecondaryButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button className="sec" onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9a8 8 0 0 1 14-3l2 2M20 3v5h-5M20 15a8 8 0 0 1-14 3l-2-2M4 21v-5h5" />
      </svg>
      {label}
    </button>
  );
}
