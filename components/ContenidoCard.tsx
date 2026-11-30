import Link from "next/link";
import type { Contenido } from "@/lib/mock/contenidos";
import { fechaCorta } from "@/lib/fechas";
import { FormatChip, StatusChip } from "./Chips";

/** Tarjeta de un contenido: celeste si es con guion, gris si es yapping. */
export default function ContenidoCard({ c }: { c: Contenido }) {
  const conGuion = c.tipo === "Con guion";
  return (
    <Link
      href={`/guiones/${c.id}`}
      className={`block rounded-[14px] border px-[16px] pb-[12px] pt-[11px] transition active:scale-[0.99] ${
        conGuion
          ? "border-[#3DB5E6]/45 bg-[#12305E]/90"
          : "border-[#4A5470]/70 bg-[#1B2136]/95"
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`text-[9.5px] font-semibold uppercase tracking-[0.16em] ${
            conGuion ? "text-[#3DB5E6]" : "text-[#A9B4C8]"
          }`}
        >
          {c.tipo}
        </span>
        <span className="text-[11.5px] text-[#A9BCE0]">{fechaCorta(c.creado)}</span>
      </div>
      <p className="mt-[3px] truncate text-[15px] font-semibold leading-snug text-white">{c.titulo}</p>
      <div className="mt-[7px] flex flex-wrap gap-[8px]">
        <FormatChip formato={c.formato} />
        <StatusChip estado={c.estado} />
      </div>
    </Link>
  );
}
