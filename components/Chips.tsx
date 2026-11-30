import { COLOR_ESTADO, COLOR_FORMATO, type Estado, type Formato } from "@/lib/contenido";

/** Chip rectangular de formato (POV, Pizarra...) con su color. */
export function FormatChip({ formato }: { formato: Formato }) {
  return (
    <span
      className="inline-flex h-[18px] items-center rounded-[5px] px-[8px] text-[10.5px] font-semibold leading-none text-white"
      style={{ background: COLOR_FORMATO[formato] }}
    >
      {formato}
    </span>
  );
}

/** Chip redondeado de estado (Idea, Guion, Grabado...). */
export function StatusChip({ estado }: { estado: Estado }) {
  const c = COLOR_ESTADO[estado];
  return (
    <span
      className="inline-flex h-[18px] items-center rounded-full px-[9px] text-[10.5px] font-semibold leading-none"
      style={{ color: c.texto, background: c.fondo }}
    >
      {estado}
    </span>
  );
}
