type Props = {
  iniciales: string;
  /** Color de fondo del círculo */
  color: string;
  /** Diámetro total en px (incluye el aro) */
  size?: number;
  /** Aro de colores alrededor (como en el ranking) */
  aro?: boolean;
};

/** Círculo con las iniciales de la persona. */
export default function Avatar({ iniciales, color, size = 36, aro = false }: Props) {
  const borde = aro ? Math.max(2, Math.round(size / 14)) : 0;
  return (
    <span
      aria-hidden
      className="flex shrink-0 items-center justify-center rounded-full"
      style={{
        width: size,
        height: size,
        padding: borde,
        background: aro ? "linear-gradient(135deg, #FFB347 0%, #FF6FA8 55%, #A78BFF 100%)" : "transparent",
      }}
    >
      <span
        className="flex h-full w-full items-center justify-center rounded-full font-bold text-[#0B1A44]"
        style={{ background: color, fontSize: size * 0.34, boxShadow: aro ? "0 0 0 2px #0B1A44 inset" : undefined }}
      >
        {iniciales}
      </span>
    </span>
  );
}
