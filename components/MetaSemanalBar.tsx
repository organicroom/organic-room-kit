type Props = {
  /** Videos hechos esta semana */
  hechos: number;
  /** Meta de videos de la semana (normalmente 6) */
  total: number;
};

/** Barra de la meta semanal dividida en tramos, con los números debajo. */
export default function MetaSemanalBar({ hechos, total }: Props) {
  const pct = total > 0 ? Math.min(100, (hechos / total) * 100) : 0;
  const tramos = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <div>
      <div className="relative h-[13px] w-full rounded-full border border-[#3B5A9A]/50 bg-[#1B2C63]">
        {/* Parte llena */}
        <div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(90deg, #1E6BFF 0%, #2FD8FF 50%, #6BE36A 100%)",
          }}
        />
        {/* Brillo en la punta */}
        {pct > 0 && pct < 100 && (
          <div
            className="absolute top-1/2 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6BE36A]/50 blur-[6px]"
            style={{ left: `${pct}%` }}
          />
        )}
        {/* Divisiones entre tramos */}
        {tramos.slice(0, -1).map((n) => (
          <span
            key={n}
            className="absolute top-1/2 h-[9px] w-[2px] -translate-y-1/2 rounded-full bg-[#0B1A44]/70"
            style={{ left: `${(n / total) * 100}%` }}
          />
        ))}
      </div>
      <div className="mt-[8px] grid" style={{ gridTemplateColumns: `repeat(${total}, 1fr)` }}>
        {tramos.map((n) => (
          <span key={n} className="text-center text-[12px] font-semibold text-white">
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}
