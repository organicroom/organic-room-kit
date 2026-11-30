"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import {
  OBJETIVOS,
  PUBLICOS,
  clave,
  contarTemas,
  temas,
  type Objetivo,
  type Publico,
} from "@/lib/mock/matriz";

const GRUPOS = [
  { campo: "problemas", titulo: "Problemas", color: "#FF8FA0" },
  { campo: "creencias", titulo: "Creencias erróneas", color: "#FFC857" },
  { campo: "deseos", titulo: "Deseos", color: "#4CD9A0" },
] as const;

export default function MatrizAngulos() {
  const [publico, setPublico] = useState<Publico>("Oficinista");
  const [objetivo, setObjetivo] = useState<Objetivo>("Quitar el dolor");
  const seleccion = temas[clave(publico, objetivo)];

  return (
    <>
      <Link href="/grabar" aria-label="Volver al Día de grabación" className="-ml-[12px] flex h-[44px] w-[44px] items-center justify-center">
        <ChevronLeft size={26} strokeWidth={2.2} />
      </Link>

      <h1 className="mt-[8px] text-[26px] font-bold leading-tight">Matriz de ángulos</h1>
      <p className="mt-[4px] text-[13.5px] text-[#A9BCE0]">Elige un tema y grábalo sin guion</p>

      {/* Tabla público × objetivo */}
      <div className="mt-[14px] grid grid-cols-[88px_1fr_1fr_1fr] gap-x-[6px] gap-y-[6px]">
        <span />
        {OBJETIVOS.map((o) => (
          <span key={o} className="px-[2px] pb-[2px] text-center text-[11.5px] font-bold leading-[1.25] text-[#E6EEFF]">
            {o}
          </span>
        ))}

        {PUBLICOS.map((p) => (
          <div key={p} className="contents">
            <span className="flex items-center text-[13px] font-bold leading-tight">{p}</span>
            {OBJETIVOS.map((o) => {
              const activa = p === publico && o === objetivo;
              const n = contarTemas(temas[clave(p, o)]);
              return (
                <button
                  key={o}
                  type="button"
                  aria-pressed={activa}
                  aria-label={`${p}, ${o}: ${n} temas`}
                  onClick={() => {
                    setPublico(p);
                    setObjetivo(o);
                  }}
                  className={`flex h-[56px] flex-col items-center justify-center rounded-[14px] border transition ${
                    activa
                      ? "border-[#3DB5E6] bg-[#3DB5E6] text-[#0B1A44]"
                      : "border-[#3B5A9A]/60 bg-[#0B1A44]/95 text-white"
                  }`}
                >
                  <span className="text-[19px] font-bold leading-none">{n}</span>
                  <span className={`mt-[3px] text-[11.5px] leading-none ${activa ? "" : "text-[#A9BCE0]"}`}>
                    {n === 1 ? "tema" : "temas"}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Temas de la celda elegida */}
      <section className="mt-[18px] rounded-[22px] border border-[#3DB5E6]/50 bg-[#0B1A44]/95 px-[16px] pb-[14px] pt-[16px]">
        <h2 className="text-[17px] font-bold">
          {publico} · {objetivo}
        </h2>

        {GRUPOS.map(({ campo, titulo, color }) => {
          const items = seleccion[campo];
          if (items.length === 0) return null;
          return (
            <div key={campo}>
              <h3 className="mb-[6px] mt-[12px] text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color }}>
                {titulo}
              </h3>
              <ul className="flex flex-col gap-[6px]">
                {items.map((t) => (
                  <li key={t} className="flex items-center gap-[8px] rounded-[12px] bg-[#16285E]/90 py-[4px] pl-[14px] pr-[4px]">
                    <span className="min-w-0 flex-1 py-[6px] text-[14px] leading-snug">{t}</span>
                    <Link
                      href={`/grabar/camara?tema=${encodeURIComponent(t)}`}
                      aria-label={`Grabar un yapping sobre: ${t}`}
                      className="flex h-[44px] w-[44px] shrink-0 items-center justify-center"
                    >
                      <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#FF5A6E]/25">
                        <span className="h-[14px] w-[14px] rounded-full bg-[#FF5A6E]" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

        <p className="mt-[18px] text-center text-[12px] text-[#A9BCE0]">
          Toca el punto rojo para grabar un yapping con ese tema
        </p>
      </section>
    </>
  );
}
