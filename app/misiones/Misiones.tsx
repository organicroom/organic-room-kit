"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronLeft, CircleDot, Flame, Lock, MessageCircle, Pencil, Scissors, Star } from "lucide-react";
import Moneda from "@/components/Moneda";
import MonedasPill from "@/components/MonedasPill";
import ProgressBar from "@/components/ProgressBar";
import SegmentedTabs from "@/components/SegmentedTabs";
import {
  bonoSemana,
  caminoOrganicRoom,
  caminoParaTodos,
  caminoProfesional,
  cierreSemana,
  misionesSemana,
  monedasMisiones,
  plan,
  racha,
  type MisionCamino,
  type TipoMision,
} from "@/lib/mock/misiones";

type Pestana = "semana" | "camino";

const ESTILO: Record<TipoMision, { borde: string; circulo: string; icono: React.ReactNode }> = {
  guionar: {
    borde: "border-[#B58CFF]/50",
    circulo: "bg-[#2A2A66]",
    icono: <Pencil size={18} strokeWidth={2.2} className="text-[#B58CFF]" />,
  },
  grabar: {
    borde: "border-[#FF5A6E]/50",
    circulo: "bg-[#3A1D3F]",
    icono: <CircleDot size={20} strokeWidth={2.4} className="text-[#FF5A6E]" />,
  },
  editar: {
    borde: "border-[#4CD9A0]/45",
    circulo: "bg-[#14403F]",
    icono: <Scissors size={18} strokeWidth={2.2} className="text-[#4CD9A0]" />,
  },
  registrar: {
    borde: "border-[#4F7BFF]/45",
    circulo: "bg-[#1B2C6B]",
    icono: <MessageCircle size={18} strokeWidth={2.2} className="text-[#4F9BFF]" />,
  },
};

function pct(hechos: number, total: number) {
  return total > 0 ? Math.floor((hechos / total) * 100) : 0;
}

function Seccion({ titulo, color, children }: { titulo: string; color: string; children: React.ReactNode }) {
  return (
    <section className="mt-[16px]">
      <h3 className="mb-[8px] text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color }}>
        {titulo}
      </h3>
      {children}
    </section>
  );
}

function FilaCamino({ m }: { m: MisionCamino }) {
  return (
    <li className="flex h-[48px] items-center gap-[10px] rounded-[14px] border border-[#3B5A9A]/55 bg-[#0B1A44]/95 pl-[12px] pr-[14px]">
      {m.hecha ? (
        <span className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#4CD9A0]">
          <Check size={15} strokeWidth={3.2} className="text-[#0B1A44]" />
        </span>
      ) : (
        <span className="h-[24px] w-[24px] shrink-0 rounded-full border-2 border-[#A9BCE0]/80" />
      )}
      <span className={`min-w-0 flex-1 truncate text-[14px] ${m.hecha ? "text-[#C9D6F0]" : "font-bold"}`}>
        {m.titulo}
      </span>
      {m.hecha && <span className="text-[12.5px] font-bold text-[#4CD9A0]">Hecha</span>}
      {m.monedas !== undefined && (
        <span className="flex items-center gap-[6px] text-[13px] font-bold text-[#FFC857]">
          <Moneda size={15} />+{m.monedas}
        </span>
      )}
      {m.avance && (
        <>
          <ProgressBar value={pct(m.avance.hechos, m.avance.total)} height={7} className="!w-[48px] shrink-0" />
          <span className="w-[38px] shrink-0 text-right text-[12.5px] font-bold">
            {m.avance.hechos}/{m.avance.total}
          </span>
        </>
      )}
    </li>
  );
}

export default function Misiones() {
  const [pestana, setPestana] = useState<Pestana>("semana");

  const todas = [...caminoParaTodos, ...caminoProfesional];
  const completadas = todas.filter((m) => m.hecha).length;
  const total = todas.length + caminoOrganicRoom.length;

  return (
    <>
      {/* Título y monedas */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-[2px]">
          <Link href="/" aria-label="Volver al Inicio" className="-ml-[12px] flex h-[44px] w-[44px] items-center justify-center">
            <ChevronLeft size={26} strokeWidth={2.2} />
          </Link>
          <h1 className="text-[26px] font-bold leading-none">Misiones</h1>
        </div>
        <MonedasPill monedas={monedasMisiones} />
      </header>

      <div className="mt-[12px]">
        <SegmentedTabs
          etiqueta="Tipo de misiones"
          activa={pestana}
          onChange={setPestana}
          opciones={[
            { valor: "semana", texto: "Esta semana" },
            { valor: "camino", texto: "Mi camino" },
          ]}
        />
      </div>

      {pestana === "semana" ? (
        <div role="tabpanel" id="panel-semana" aria-labelledby="tab-semana">
          {/* Racha */}
          <div className="mt-[14px] flex items-center gap-[14px] rounded-[18px] border border-[#FF8A3D]/45 bg-[#26172E]/95 px-[14px] py-[14px]">
            <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-[#4A2A2E]">
              <Flame size={26} className="fill-[#FF8A3D] text-[#FF8A3D]" />
            </span>
            <div className="min-w-0">
              <p className="text-[17px] font-bold leading-tight">Racha de {racha.semanas} semanas</p>
              <p className="mt-[2px] text-[12.5px] leading-tight text-[#C9D6F0]">
                Completa esta semana para el logro de {racha.logro}
              </p>
              <div className="mt-[8px] flex gap-[6px]" role="img" aria-label={`${racha.semanas} de ${racha.logro} semanas`}>
                {Array.from({ length: racha.logro }, (_, i) => (
                  <span
                    key={i}
                    className={`h-[5px] w-[28px] rounded-full ${i < racha.semanas ? "bg-[#FF8A3D]" : "bg-[#3A3F5E]"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-[18px] flex items-baseline justify-between">
            <h2 className="text-[16px] font-bold">Misiones de la semana</h2>
            <span className="text-[12.5px] text-[#A9BCE0]">{cierreSemana}</span>
          </div>

          <ul className="mt-[8px] flex flex-col gap-[10px]">
            {misionesSemana.map((m) => {
              const e = ESTILO[m.tipo];
              const hecha = m.hechos >= m.total;
              const p = pct(m.hechos, m.total);
              return (
                <li key={m.id} className={`rounded-[18px] border bg-[#0B1A44]/95 px-[14px] pb-[11px] pt-[12px] ${e.borde}`}>
                  <div className="flex gap-[12px]">
                    <span className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full ${e.circulo}`}>
                      {e.icono}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-[8px]">
                        <div className="min-w-0">
                          <h3 className="text-[15.5px] font-bold leading-tight">{m.titulo}</h3>
                          <p className="text-[12.5px] leading-tight text-[#A9BCE0]">
                            {m.hechos} de {m.total}
                          </p>
                        </div>
                        {hecha && (
                          <span className="-mt-[2px] flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#4CD9A0]">
                            <Check size={16} strokeWidth={3.2} className="text-[#0B1A44]" />
                          </span>
                        )}
                      </div>
                      <div className="mt-[6px] flex items-center gap-[14px]">
                        <ProgressBar value={p} variant={hecha ? "verde" : "gradient"} height={8} className="flex-1" />
                        <span className="shrink-0 text-[13px] font-bold text-[#3DB5E6]">+{m.xp} XP</span>
                        <span className="flex w-[44px] shrink-0 items-center gap-[6px] text-[13px] font-bold text-[#FFC857]">
                          <Moneda size={16} />
                          {m.monedas}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Bono (deja espacio a Jarvis a la derecha) */}
          <div className="mt-[14px] flex w-[calc(100%-66px)] items-center gap-[14px] rounded-[18px] border-[1.5px] border-dashed border-[#FFC857]/70 bg-[#2A2A3A]/80 px-[16px] py-[12px]">
            <Star size={26} strokeWidth={1.8} className="shrink-0 text-[#FFC857]" />
            <div className="min-w-0">
              <p className="text-[15px] font-bold leading-tight text-[#FFC857]">{bonoSemana.titulo}</p>
              <p className="mt-[2px] text-[12.5px] leading-tight text-[#E6EEFF]">{bonoSemana.detalle}</p>
            </div>
          </div>
        </div>
      ) : (
        <div role="tabpanel" id="panel-camino" aria-labelledby="tab-camino" className="pb-[70px]">
          <div className="mt-[16px] flex items-baseline justify-between">
            <p className="text-[14px] font-bold text-[#C9D6F0]">Tu plan: {plan}</p>
            <span className="text-[13.5px] text-[#C9D6F0]">
              {completadas} de {total} completadas
            </span>
          </div>

          <Seccion titulo="Para todos" color="#3DB5E6">
            <ul className="flex flex-col gap-[8px]">
              {caminoParaTodos.map((m) => (
                <FilaCamino key={m.id} m={m} />
              ))}
            </ul>
          </Seccion>

          <Seccion titulo="Profesional" color="#B58CFF">
            <ul className="flex flex-col gap-[8px]">
              {caminoProfesional.map((m) => (
                <FilaCamino key={m.id} m={m} />
              ))}
            </ul>
          </Seccion>

          <Seccion titulo="Organic Room" color="#FFC857">
            <div className="rounded-[18px] border-[1.5px] border-dashed border-[#FFC857]/55 bg-[#0B1233]/95 px-[16px] pb-[14px] pt-[14px]">
              <ul className="flex flex-col gap-[14px]">
                {caminoOrganicRoom.map((t) => (
                  <li key={t} className="flex items-center gap-[12px] text-[14.5px] text-[#A9BCE0]">
                    <Lock size={18} strokeWidth={1.8} className="shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-[16px] flex h-[48px] w-full items-center justify-center rounded-[14px] bg-[#FFC857] text-[15.5px] font-bold text-[#2A1F00]"
              >
                Desbloquear con Organic Room
              </button>
            </div>
          </Seccion>
        </div>
      )}
    </>
  );
}
