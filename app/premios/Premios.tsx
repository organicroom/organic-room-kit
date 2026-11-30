"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, FileText, MessageCircle, UserRound, type LucideIcon } from "lucide-react";
import IlustracionDecoracion from "@/components/IlustracionDecoracion";
import Moneda from "@/components/Moneda";
import MonedasPill from "@/components/MonedasPill";
import { miles } from "@/lib/formato";
import { monedasMisiones } from "@/lib/mock/misiones";
import { beneficios, decoraciones, mentor, type IconoBeneficio } from "@/lib/mock/premios";

const ICONOS: Record<IconoBeneficio, LucideIcon> = {
  guion: FileText,
  perfil: UserRound,
  llamada: MessageCircle,
};

export default function Premios() {
  const monedas = monedasMisiones;
  const [aviso, setAviso] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Mientras no hay base de datos, canjear solo muestra un aviso
  function canjear(nombre: string) {
    setAviso(`Canjear «${nombre}» se activa cuando conectemos la base de datos`);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAviso(null), 2600);
  }

  return (
    <>
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-[2px]">
          <Link href="/" aria-label="Volver al Inicio" className="-ml-[12px] flex h-[44px] w-[44px] items-center justify-center">
            <ChevronLeft size={26} strokeWidth={2.2} />
          </Link>
          <h1 className="text-[26px] font-bold leading-none">Premios</h1>
        </div>
        <MonedasPill monedas={monedas} />
      </header>

      {/* Decoraciones */}
      <section className="mt-[20px]" aria-labelledby="h-consulta">
        <h2 id="h-consulta" className="text-[20px] font-bold leading-tight">
          Para tu consulta
        </h2>
        <p className="mt-[2px] text-[13.5px] text-[#C9D6F0]">Decora tu isla y hazla única en la comunidad</p>

        <ul className="-mx-[16px] mt-[12px] flex snap-x scroll-px-[16px] gap-[10px] overflow-x-auto px-[16px] pb-[4px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {decoraciones.map((d) => (
            <li
              key={d.id}
              className={`flex w-[112px] shrink-0 snap-start flex-col rounded-[20px] border bg-[#0F1D4B]/95 p-[9px] ${
                d.destacada ? "border-[#3DB5E6]" : "border-[#3B5A9A]/60"
              }`}
            >
              <div className="h-[70px] rounded-[12px] bg-[#16285E]/90 px-[6px] py-[4px]">
                <IlustracionDecoracion id={d.id} />
              </div>
              <p className="ml-[3px] mt-[9px] text-[14px] font-bold leading-tight">{d.nombre}</p>
              {d.enIsla ? (
                <span className="mt-[6px] flex h-[28px] items-center justify-center rounded-full bg-[#14403F] text-[12.5px] font-bold text-[#4CD9A0]">
                  En tu isla
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => canjear(d.nombre)}
                  aria-label={`Comprar ${d.nombre} por ${d.precio} monedas`}
                  className="-mb-[8px] mt-[0px] flex h-[44px] items-center"
                >
                  <span className="flex h-[28px] w-full items-center justify-center gap-[8px] rounded-full bg-[#3A3F55] text-[13.5px] font-bold text-[#FFC857]">
                    <Moneda size={16} />
                    {d.precio}
                  </span>
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Beneficios reales */}
      <section className="mt-[22px]" aria-labelledby="h-mentor">
        <h2 id="h-mentor" className="text-[20px] font-bold leading-tight">
          Con {mentor}
        </h2>
        <p className="mt-[2px] text-[13.5px] text-[#C9D6F0]">Beneficios reales para tu contenido</p>

        <ul className="mt-[12px] flex flex-col gap-[10px]">
          {beneficios.map((b) => {
            const Icono = ICONOS[b.icono];
            const alcanza = monedas >= b.precio;
            const faltan = b.precio - monedas;
            const pct = Math.min(100, (monedas / b.precio) * 100);
            return (
              <li
                key={b.id}
                className={`rounded-[18px] border bg-[#0F1D4B]/95 px-[14px] pb-[10px] pt-[12px] ${
                  alcanza ? "border-[#FFC857]/60" : "border-[#3B5A9A]/55"
                }`}
              >
                <div className="flex items-center gap-[12px]">
                  <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#2A2F4A]">
                    <Icono size={18} strokeWidth={2} className="text-[#FFC857]" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-bold leading-tight">{b.titulo}</h3>
                    <p className="text-[12.5px] leading-tight text-[#C9D6F0]">{b.detalle}</p>
                  </div>
                </div>

                <div className="mt-[6px] flex min-h-[44px] items-center justify-between gap-[14px]">
                  <span className="flex items-center gap-[8px] text-[15px] font-bold text-[#FFC857]">
                    <Moneda size={17} />
                    {miles(b.precio)}
                  </span>
                  {alcanza ? (
                    <button
                      type="button"
                      onClick={() => canjear(b.titulo)}
                      className="h-[44px] w-[42%] rounded-full bg-[#FFC857] text-[15px] font-bold text-[#2A1F00] active:scale-[0.98]"
                    >
                      Canjear
                    </button>
                  ) : (
                    <>
                      <div
                        role="progressbar"
                        aria-label="Avance hacia el premio"
                        aria-valuenow={Math.round(pct)}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-[8px] flex-1 overflow-hidden rounded-full bg-[#1F2E5C]"
                      >
                        <div className="h-full rounded-full bg-[#3E5A99]" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="shrink-0 text-[13.5px] font-bold text-[#E6EEFF]">Te faltan {miles(faltan)}</span>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {aviso && (
        <div
          role="status"
          className="fixed inset-x-0 bottom-[104px] z-50 mx-auto w-fit max-w-[90%] rounded-full border border-[#3B5A9A]/60 bg-[#0B1A44] px-4 py-2 text-center text-[12.5px] text-[#C9D6F0] shadow-lg"
        >
          {aviso}
        </div>
      )}
    </>
  );
}
