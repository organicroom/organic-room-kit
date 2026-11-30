"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronLeft, FileText, Mic, Play, Sparkles, Target } from "lucide-react";
import { useJarvis } from "@/components/jarvis/JarvisProvider";
import Moneda from "@/components/Moneda";
import SkyBackground from "@/components/SkyBackground";
import Silueta from "@/components/Silueta";
import { leccionAbierta as L, leccionesModulo } from "@/lib/mock/aprender";
import { Aviso, useAviso } from "@/lib/useAviso";

function mmss(seg: number) {
  return `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, "0")}`;
}

export default function Leccion() {
  const [completada, setCompletada] = useState(false);
  const { texto, mostrar } = useAviso();
  const { abrir } = useJarvis();
  const avance = (L.visto / L.duracion) * 100;

  return (
    <>
      <SkyBackground variante="anillo" oscuridad={0.4} />

      {/* Video (provisorio) */}
      <div
        className="relative h-[236px] overflow-hidden"
        style={{ background: "linear-gradient(180deg, #2F6BFF 0%, #2FA0FF 60%, #2FD0FF 100%)" }}
      >
        <Silueta className="absolute bottom-0 right-[2px] h-[170px] w-[190px]" />
        <Link href="/aprender" aria-label="Volver a Aprender" className="absolute left-[4px] top-[36px] flex h-[44px] w-[44px] items-center justify-center">
          <ChevronLeft size={26} strokeWidth={2.2} />
        </Link>
        <button
          type="button"
          aria-label="Reproducir video"
          onClick={() => mostrar("Los videos se conectan cuando subamos las lecciones")}
          className="absolute left-1/2 top-[96px] flex h-[46px] w-[46px] -translate-x-1/2 items-center justify-center rounded-full bg-[#EAF4FF]"
        >
          <Play size={20} className="ml-[2px] fill-[#0B1A44] text-[#0B1A44]" />
        </button>
        <p className="absolute bottom-[26px] left-[16px] text-[13px] font-bold">
          {mmss(L.visto)} / {mmss(L.duracion)}
        </p>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/35">
          <div className="relative h-full bg-[#FF5A6E]" style={{ width: `${avance}%` }}>
            <span className="absolute right-0 top-1/2 h-[12px] w-[12px] -translate-y-1/2 translate-x-1/2 rounded-full bg-[#FF5A6E]" />
          </div>
        </div>
      </div>

      <div className="px-[16px]">
        {/* Título */}
        <p className="mt-[16px] text-[11px] font-bold uppercase tracking-[0.18em] text-[#3DB5E6]">
          Módulo {L.modulo} · Lección {L.numero}
        </p>
        <h1 className="mt-[2px] text-[26px] font-bold leading-tight">{L.titulo}</h1>
        <p className="mt-[6px] text-[14px] leading-snug text-[#C9D6F0]">{L.descripcion}</p>

        {/* Acciones */}
        <div className="mt-[14px] flex gap-[10px]">
          <button
            type="button"
            aria-pressed={completada}
            onClick={() => setCompletada((c) => !c)}
            className={`flex h-[44px] flex-1 items-center justify-center gap-[8px] rounded-full text-[14.5px] font-bold text-[#0B1A44] transition ${
              completada ? "bg-[#4CD9A0]" : "bg-[#3DB5E6]"
            }`}
          >
            <Check size={19} strokeWidth={3} />
            {completada ? "Completada" : "Marcar completada"}
          </button>
          <Link
            href="/aprender?tab=herramientas"
            className="flex h-[44px] flex-1 items-center justify-center gap-[8px] rounded-full border border-[#3B5A9A]/70 bg-[#0B1A44]/90 px-[8px] text-[13.5px] font-bold text-[#3DB5E6]"
          >
            <FileText size={18} strokeWidth={2} className="shrink-0" />
            <span className="truncate">{L.plantilla}</span>
          </Link>
        </div>

        {/* Misión de la lección */}
        <div className="mt-[14px] flex items-center gap-[10px] rounded-[16px] border border-[#FFC857]/60 bg-[#221F26]/95 py-[9px] pl-[12px] pr-[10px]">
          <Target size={24} strokeWidth={1.8} className="shrink-0 text-[#FFC857]" />
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-bold leading-tight text-[#FFC857]">Misión de la lección</p>
            <p className="text-[12px] leading-tight">{L.mision.texto}</p>
          </div>
          <span className="flex shrink-0 items-center gap-[5px] self-end text-[12.5px] font-bold text-[#FFC857]">
            <Moneda size={15} />+{L.mision.monedas}
          </span>
        </div>

        {/* Lecciones del módulo */}
        <div className="mt-[18px] flex items-baseline justify-between">
          <h2 className="text-[16px] font-bold">
            Módulo {L.modulo} · {L.tituloModulo}
          </h2>
          <span className="text-[13px] text-[#C9D6F0]">
            {L.numero} de {leccionesModulo.length}
          </span>
        </div>
        <ol className="mt-[8px] flex flex-col gap-[7px]">
          {leccionesModulo.map((l) => {
            const actual = l.numero === L.numero;
            return (
              <li
                key={l.numero}
                aria-current={actual ? "true" : undefined}
                className={`flex h-[44px] items-center gap-[12px] rounded-[14px] border pl-[12px] pr-[14px] ${
                  actual ? "border-[#3DB5E6] bg-[#143266]/90" : "border-[#3B5A9A]/45 bg-[#0B1A44]/95"
                }`}
              >
                {l.hecha ? (
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#4CD9A0]">
                    <Check size={16} strokeWidth={3.2} className="text-[#0B1A44]" />
                  </span>
                ) : actual ? (
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#3DB5E6]">
                    <Play size={12} className="ml-[1px] fill-[#0B1A44] text-[#0B1A44]" />
                  </span>
                ) : (
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full border-2 border-[#A9BCE0]/80 text-[11.5px] font-bold">
                    {l.numero}
                  </span>
                )}
                <span className={`min-w-0 flex-1 truncate text-[14.5px] ${l.hecha || actual ? "font-bold" : ""}`}>
                  {l.titulo}
                </span>
                <span className="shrink-0 text-[13px] text-[#C9D6F0]">{mmss(l.duracion)}</span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Preguntar al coach (ocupa el lugar del botón flotante de Jarvis) */}
      <div className="fixed inset-x-0 bottom-[92px] z-40 mx-auto max-w-[430px] px-[16px]">
        <button
          type="button"
          onClick={() => abrir({ contexto: L.titulo })}
          className="flex h-[48px] w-full items-center gap-[12px] rounded-[18px] border border-[#7B6BFF]/70 bg-[#1A1840]/95 pl-[8px] pr-[14px] text-left shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md"
        >
          <span
            className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full"
            style={{ background: "linear-gradient(140deg, #3DB5E6 0%, #6E8BFF 55%, #9A7BFF 100%)" }}
          >
            <Sparkles size={17} strokeWidth={2} />
          </span>
          <span className="min-w-0 flex-1 truncate text-[14px] font-bold">{L.coach}</span>
          <Mic size={19} strokeWidth={2} className="shrink-0 text-[#C9D6F0]" />
        </button>
      </div>

      <Aviso texto={texto} />
    </>
  );
}
