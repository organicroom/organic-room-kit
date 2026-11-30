"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check } from "lucide-react";

type Props<T extends string> = {
  /** Texto para lectores de pantalla, por ejemplo "Formato" */
  etiqueta: string;
  valor: T;
  opciones: readonly T[];
  onChange: (v: T) => void;
  /** Cómo se dibuja cada opción (normalmente un chip) */
  render: (v: T) => ReactNode;
};

/** Un chip que al tocarlo abre una lista para elegir otro valor. */
export default function ChipSelector<T extends string>({ etiqueta, valor, opciones, onChange, render }: Props<T>) {
  const [abierto, setAbierto] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Cerrar al tocar fuera o con Escape
  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setAbierto(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", esc);
    };
  }, [abierto]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={`${etiqueta}: ${valor}. Cambiar`}
        aria-expanded={abierto}
        onClick={() => setAbierto((a) => !a)}
        className="-my-[10px] flex min-h-[44px] items-center"
      >
        {render(valor)}
      </button>
      {abierto && (
        <ul
          role="listbox"
          aria-label={etiqueta}
          className="absolute left-0 top-full z-50 mt-1 max-h-[300px] w-[230px] overflow-y-auto rounded-[14px] border border-[#3B5A9A]/60 bg-[#0B1A44] p-[6px] shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
        >
          {opciones.map((o) => (
            <li key={o}>
              <button
                type="button"
                role="option"
                aria-selected={o === valor}
                onClick={() => {
                  onChange(o);
                  setAbierto(false);
                }}
                className="flex min-h-[40px] w-full items-center justify-between rounded-[10px] px-[8px] hover:bg-white/5"
              >
                {render(o)}
                {o === valor && <Check size={16} className="text-[#3DB5E6]" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
