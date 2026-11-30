"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, ChevronLeft, Flame, Gift, Target, Trophy, Users, type LucideIcon } from "lucide-react";
import { escribirLocal, leerLocal } from "@/lib/guardadoLocal";
import { GRUPOS, avisos, type TipoAviso } from "@/lib/mock/avisos";

const CLAVE_LEIDOS = "or-avisos-leidos";

const ESTILO: Record<TipoAviso, { icono: LucideIcon; color: string; fondo: string }> = {
  recordatorio: { icono: Bell, color: "#3DB5E6", fondo: "#16306A" },
  logro: { icono: Trophy, color: "#FFC857", fondo: "#4A3C1E" },
  mision: { icono: Target, color: "#B58CFF", fondo: "#2A2A66" },
  comunidad: { icono: Users, color: "#FF8FB8", fondo: "#4A2347" },
  racha: { icono: Flame, color: "#FF8A3D", fondo: "#4A2A2E" },
  premio: { icono: Gift, color: "#4CD9A0", fondo: "#14403F" },
};

export default function Avisos() {
  // Ids de avisos que ya se leyeron (se guarda en este navegador)
  const [leidos, setLeidos] = useState<string[]>([]);

  useEffect(() => {
    const g = leerLocal<string[]>(CLAVE_LEIDOS);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga única desde el navegador
    if (g) setLeidos(g);
  }, []);

  const esNuevo = (id: string) => !!avisos.find((a) => a.id === id)?.nuevo && !leidos.includes(id);
  const sinLeer = avisos.filter((a) => esNuevo(a.id)).length;

  function marcarLeidos(ids: string[]) {
    setLeidos((prev) => {
      const nuevo = Array.from(new Set([...prev, ...ids]));
      escribirLocal(CLAVE_LEIDOS, nuevo);
      return nuevo;
    });
  }

  return (
    <>
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-[2px]">
          <Link href="/" aria-label="Volver al Inicio" className="-ml-[12px] flex h-[44px] w-[44px] items-center justify-center">
            <ChevronLeft size={26} strokeWidth={2.2} />
          </Link>
          <h1 className="text-[26px] font-bold leading-none">Avisos</h1>
        </div>
        <button
          type="button"
          disabled={sinLeer === 0}
          onClick={() => marcarLeidos(avisos.map((a) => a.id))}
          className="flex h-[44px] items-center px-[4px] text-[13.5px] font-bold text-[#3DB5E6] disabled:text-[#5E7399]"
        >
          Marcar todo como leído
        </button>
      </header>

      <p className="mt-[2px] text-[13px] text-[#A9BCE0]" aria-live="polite">
        {sinLeer === 0 ? "Estás al día" : sinLeer === 1 ? "1 aviso sin leer" : `${sinLeer} avisos sin leer`}
      </p>

      {avisos.length === 0 && (
        <p className="mt-[24px] rounded-[18px] border border-dashed border-[#3B5A9A]/60 px-4 py-8 text-center text-[13.5px] text-[#A9BCE0]">
          Todavía no tienes avisos.
        </p>
      )}

      {GRUPOS.map((grupo) => {
        const items = avisos.filter((a) => a.grupo === grupo);
        if (items.length === 0) return null;
        return (
          <section key={grupo} className="mt-[18px]" aria-labelledby={`h-${grupo}`}>
            <h2 id={`h-${grupo}`} className="mb-[8px] text-[11px] font-bold uppercase tracking-[0.18em] text-[#8FA3C8]">
              {grupo}
            </h2>
            <ul className="flex flex-col gap-[8px]">
              {items.map((a) => {
                const { icono: Icono, color, fondo } = ESTILO[a.tipo];
                const nuevo = esNuevo(a.id);
                return (
                  <li key={a.id}>
                    <Link
                      href={a.href}
                      onClick={() => marcarLeidos([a.id])}
                      className={`flex min-h-[64px] items-center gap-[12px] rounded-[18px] border py-[10px] pl-[12px] pr-[14px] active:scale-[0.99] ${
                        nuevo ? "border-[#3DB5E6]/70 bg-[#10285C]/95" : "border-[#3B5A9A]/45 bg-[#0B1A44]/95"
                      }`}
                    >
                      <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full" style={{ background: fondo }}>
                        <Icono size={19} strokeWidth={2.1} style={{ color }} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className={`text-[14.5px] leading-tight ${nuevo ? "font-bold" : "font-semibold"}`}>
                          {a.titulo}
                          {nuevo && <span className="sr-only"> (sin leer)</span>}
                        </p>
                        <p className="mt-[2px] text-[12.5px] leading-snug text-[#C9D6F0]">{a.detalle}</p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-[6px] self-start pt-[2px]">
                        <span className="text-[11.5px] text-[#A9BCE0]">{a.cuando}</span>
                        {nuevo && <span aria-hidden className="h-[9px] w-[9px] rounded-full bg-[#FF5A6E] shadow-[0_0_8px_rgba(255,90,110,0.7)]" />}
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </>
  );
}
