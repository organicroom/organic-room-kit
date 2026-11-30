"use client";

import type { ReactNode } from "react";

type Opcion<T extends string> = {
  valor: T;
  texto: string;
  /** Ícono opcional a la izquierda del texto */
  icono?: ReactNode;
  /** Color de la pestaña cuando está activa (celeste por defecto) */
  acento?: "celeste" | "dorado";
};

type Props<T extends string> = {
  etiqueta: string;
  opciones: readonly Opcion<T>[];
  activa: T;
  onChange: (v: T) => void;
};

const ACTIVA = {
  celeste: "bg-[#3DB5E6] text-[#0B1A44]",
  dorado: "bg-[#FFC857] text-[#2A1F00]",
};
const INACTIVA = {
  celeste: "text-[#C9D6F0]",
  dorado: "text-[#FFC857]",
};

/** Pestañas en forma de píldora (Esta semana / Mi camino, Mi camino / Ranking...). */
export default function SegmentedTabs<T extends string>({ etiqueta, opciones, activa, onChange }: Props<T>) {
  return (
    <div
      role="tablist"
      aria-label={etiqueta}
      className="flex h-[46px] items-center rounded-full border border-[#3B5A9A]/60 bg-[#0B1A44]/90 p-[4px]"
    >
      {opciones.map((o) => {
        const on = o.valor === activa;
        const acento = o.acento ?? "celeste";
        return (
          <button
            key={o.valor}
            type="button"
            role="tab"
            id={`tab-${o.valor}`}
            aria-selected={on}
            aria-controls={`panel-${o.valor}`}
            onClick={() => onChange(o.valor)}
            className={`flex h-full flex-1 items-center justify-center gap-[8px] rounded-full text-[15px] transition ${
              on ? `${ACTIVA[acento]} font-bold` : INACTIVA[acento]
            }`}
          >
            {o.icono}
            {o.texto}
          </button>
        );
      })}
    </div>
  );
}
