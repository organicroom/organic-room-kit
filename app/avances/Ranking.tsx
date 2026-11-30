"use client";

import { useState } from "react";
import Avatar from "@/components/Avatar";
import Isla from "@/components/Isla";
import { PERIODOS, notaRanking, personas, type Periodo, type Persona } from "@/lib/mock/avances";

const COLUMNAS = "grid-cols-[24px_36px_44px_1fr_40px_34px_30px] gap-x-[6px]";

function Posicion({ n }: { n: number }) {
  const medalla =
    n === 1 ? "bg-[#FFC857] text-[#3A2A00]" : n === 2 ? "bg-[#D5DAE8] text-[#26304A]" : n === 3 ? "bg-[#E0954F] text-[#3A1F00]" : "";
  return medalla ? (
    <span className={`flex h-[24px] w-[24px] items-center justify-center rounded-full text-[12.5px] font-bold ${medalla}`}>
      {n}
    </span>
  ) : (
    <span className="text-center text-[13.5px] font-bold text-[#A9BCE0]">{n}</span>
  );
}

function Fila({ p, n, periodo }: { p: Persona; n: number; periodo: Periodo }) {
  return (
    <li
      aria-current={p.esTu ? "true" : undefined}
      className={`grid min-h-[58px] items-center rounded-[16px] border py-[6px] pl-[12px] pr-[8px] ${COLUMNAS} ${
        p.esTu ? "border-[#FFC857]/70 bg-[#2B2512]/95" : "border-[#3B5A9A]/45 bg-[#0B1A44]/95"
      }`}
    >
      <Posicion n={n} />
      <Avatar iniciales={p.iniciales} color={p.color} size={36} aro />
      <Isla nivel={p.nivel} className="w-[44px]" />
      <div className="min-w-0">
        <p className="truncate text-[14.5px] font-bold leading-tight">{p.nombre}</p>
        <p className="truncate text-[11px] leading-tight text-[#A9BCE0]">
          Nivel {p.nivel} · {p.profesion}
        </p>
      </div>
      <span className="text-center text-[16px] font-bold">{p.videos[periodo]}</span>
      <span className="text-center text-[15px] font-bold text-[#FF8A3D]">{p.semanas}</span>
      <span className="text-center text-[15px] font-bold text-[#4CD9A0]">{p.pacientes ?? "—"}</span>
    </li>
  );
}

export default function Ranking() {
  const [periodo, setPeriodo] = useState<Periodo>("semanal");

  // Se ordena por videos del periodo; en empate se mantiene el orden de la lista
  const ordenadas = [...personas].sort((a, b) => b.videos[periodo] - a.videos[periodo]);
  const miPosicion = ordenadas.findIndex((p) => p.esTu) + 1;
  const yo = ordenadas[miPosicion - 1];

  return (
    <div role="tabpanel" id="panel-ranking" aria-labelledby="tab-ranking">
      <h2 className="mt-[14px] text-[20px] font-bold leading-tight">Liga de constancia</h2>
      <p className="mt-[2px] text-[13px] text-[#C9D6F0]">Se ordena por videos publicados en el periodo</p>

      {/* Periodo */}
      <div
        role="group"
        aria-label="Periodo del ranking"
        className="mt-[12px] flex h-[38px] items-center rounded-full border border-[#3B5A9A]/60 bg-[#0B1A44]/90 p-[3px]"
      >
        {PERIODOS.map((o) => {
          const on = o.valor === periodo;
          return (
            <button
              key={o.valor}
              type="button"
              aria-pressed={on}
              onClick={() => setPeriodo(o.valor)}
              className={`h-full flex-1 rounded-full text-[13.5px] transition ${
                on
                  ? "border border-[#FFC857] bg-[#3A3326] font-bold text-[#FFC857]"
                  : "border border-transparent text-[#E6EEFF]"
              }`}
            >
              {o.texto}
            </button>
          );
        })}
      </div>

      {/* Tu posición */}
      <div className="mt-[8px] flex items-center gap-[8px] rounded-[18px] border border-[#FFC857]/70 bg-[#2B2512]/95 py-[8px] pl-[14px] pr-[16px]">
        <span className="w-[34px] shrink-0 text-[20px] font-bold text-[#FFC857]">{miPosicion}º</span>
        <Avatar iniciales={yo.iniciales} color={yo.color} size={40} aro />
        <Isla nivel={yo.nivel} className="w-[50px]" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-bold leading-tight">Tú · {yo.nombre}</p>
          <p className="truncate text-[11.5px] leading-tight text-[#C9D6F0]">
            Nivel {yo.nivel} · {yo.profesion}
          </p>
        </div>
        <div className="shrink-0 text-center">
          <p className="text-[19px] font-bold leading-none">{yo.videos[periodo]}</p>
          <p className="mt-[2px] text-[12px] leading-none text-[#C9D6F0]">videos</p>
        </div>
      </div>

      {/* Tabla */}
      <div
        aria-hidden
        className={`mt-[14px] grid pl-[12px] pr-[8px] text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#8FA3C8] ${COLUMNAS}`}
      >
        <span>#</span>
        <span>Foto</span>
        <span>Isla</span>
        <span />
        <span className="text-center">Videos</span>
        <span className="text-center">Sem.</span>
        <span className="text-center">Pac.</span>
      </div>
      <ol className="mt-[6px] flex flex-col gap-[7px]">
        {ordenadas.map((p, i) => (
          <Fila key={p.id} p={p} n={i + 1} periodo={periodo} />
        ))}
      </ol>

      <p className="mt-[14px] text-center text-[12px] text-[#C9D6F0]">{notaRanking}</p>
    </div>
  );
}
