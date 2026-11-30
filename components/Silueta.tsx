/** Silueta de persona (cabeza y hombros) para las portadas de video provisorias. */
export default function Silueta({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" className={className} aria-hidden>
      <circle cx="50" cy="30" r="19" fill="rgba(8,50,120,0.35)" />
      <path d="M8 100 C8 66 26 56 50 56 C74 56 92 66 92 100Z" fill="rgba(8,50,120,0.35)" />
    </svg>
  );
}
