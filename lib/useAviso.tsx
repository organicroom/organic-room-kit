"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Aviso temporal (tipo toast). `mostrar("texto")` lo muestra por unos segundos. */
export function useAviso(duracion = 2600) {
  const [texto, setTexto] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const mostrar = useCallback(
    (t: string) => {
      setTexto(t);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setTexto(null), duracion);
    },
    [duracion],
  );

  return { texto, mostrar };
}

/** Cómo se dibuja el aviso (sobre el menú inferior). */
export function Aviso({ texto }: { texto: string | null }) {
  if (!texto) return null;
  return (
    <div
      role="status"
      className="fixed inset-x-0 bottom-[150px] z-50 mx-auto w-fit max-w-[90%] rounded-full border border-[#3B5A9A]/60 bg-[#0B1A44] px-4 py-2 text-center text-[12.5px] text-[#C9D6F0] shadow-lg"
    >
      {texto}
    </div>
  );
}
