import { Apple, Brain, CirclePlus, Droplet, Ear, Hand, PersonStanding, type LucideIcon } from "lucide-react";
import type { IdIcono } from "@/lib/mock/registro";

type Props = {
  icono: IdIcono;
  size?: number;
  strokeWidth?: number;
  className?: string;
};

const DE_LUCIDE: Partial<Record<IdIcono, LucideIcon>> = {
  persona: PersonStanding,
  manzana: Apple,
  cerebro: Brain,
  gota: Droplet,
  oreja: Ear,
  mano: Hand,
  mas: CirclePlus,
};

/** Ícono de una profesión (o del logo del letrero). Hereda el color del texto. */
export default function IconoProfesion({ icono, size = 24, strokeWidth = 2, className }: Props) {
  const Lucide = DE_LUCIDE[icono];
  if (Lucide) return <Lucide size={size} strokeWidth={strokeWidth} className={className} aria-hidden />;

  const comunes = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  // Diente: media silueta y su espejo
  if (icono === "diente") {
    const mitad =
      "M12 5.2 C11 4.2 9.8 3.5 8 3.5 C5.5 3.5 4 5.4 4 7.8 C4 9.7 4.7 10.9 5.3 12.6 " +
      "C6 14.7 6 17.6 6.8 20 C7.1 20.8 7.7 21 8.3 21 C9.4 21 9.7 19.6 10 18 C10.2 16.9 10.7 15.8 12 15.8";
    return (
      <svg {...comunes}>
        <path d={mitad} />
        <path d={mitad} transform="matrix(-1 0 0 1 24 0)" />
      </svg>
    );
  }

  // Columna (vértebras)
  return (
    <svg {...comunes}>
      <path d="M12 2.5v19" />
      <rect x="8.5" y="4" width="7" height="3" rx="1.5" />
      <rect x="8" y="9" width="8" height="3" rx="1.5" />
      <rect x="8.5" y="14" width="7" height="3" rx="1.5" />
    </svg>
  );
}
