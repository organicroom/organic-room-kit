"use client";

import { useState } from "react";
import ContenidoCard from "@/components/ContenidoCard";
import { ESTADOS, type Estado } from "@/lib/contenido";
import type { Contenido } from "@/lib/mock/contenidos";

type Filtro = "Todos" | Estado;
const FILTROS: Filtro[] = ["Todos", ...ESTADOS];

/** Filtros por estado + lista de tarjetas. */
export default function GuionesLista({ contenidos }: { contenidos: Contenido[] }) {
  const [filtro, setFiltro] = useState<Filtro>("Todos");
  const visibles = filtro === "Todos" ? contenidos : contenidos.filter((c) => c.estado === filtro);

  return (
    <>
      <div className="-mx-[16px] mt-[16px] flex gap-[7px] overflow-x-auto px-[16px] pb-[2px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FILTROS.map((f) => {
          const activo = f === filtro;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFiltro(f)}
              aria-pressed={activo}
              className={`flex h-[28px] shrink-0 items-center rounded-full px-[12px] text-[12.5px] transition ${
                activo
                  ? "bg-[#3DB5E6] font-semibold text-[#0B1A44]"
                  : "border border-[#3B5A9A]/60 bg-[#0B1A44]/90 text-[#C9D6F0]"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      <div className="mt-[12px] flex flex-col gap-[8px]">
        {visibles.map((c) => (
          <ContenidoCard key={c.id} c={c} />
        ))}
        {visibles.length === 0 && (
          <p className="rounded-[14px] border border-dashed border-[#3B5A9A]/60 px-4 py-6 text-center text-[13px] text-[#A9BCE0]">
            No tienes contenidos en «{filtro}».
          </p>
        )}
      </div>
    </>
  );
}
