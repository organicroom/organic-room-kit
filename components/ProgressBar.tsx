type Props = {
  /** Porcentaje de 0 a 100 */
  value: number;
  /** "gradient": degradado azul → celeste → verde; "solid": celeste; "verde": verde (hecho) */
  variant?: "gradient" | "solid" | "verde";
  /** Alto de la barra en px */
  height?: number;
  className?: string;
};

export default function ProgressBar({
  value,
  variant = "gradient",
  height = 8,
  className = "",
}: Props) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      className={`w-full overflow-hidden rounded-full bg-[#1B2C63] ${className}`}
      style={{ height }}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full"
        style={{
          width: `${pct}%`,
          background:
            variant === "gradient"
              ? "linear-gradient(90deg, #1E6BFF 0%, #2FD8FF 55%, #6BE36A 100%)"
              : variant === "verde"
                ? "#4CD9A0"
                : "#3DB5E6",
        }}
      />
    </div>
  );
}
