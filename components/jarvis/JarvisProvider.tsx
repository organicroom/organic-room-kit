"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import JarvisSheet from "./JarvisSheet";

type OpcionesAbrir = {
  /** Texto del chip «Sobre: …». Si no se indica, se deduce de la pantalla. */
  contexto?: string;
};

type JarvisContexto = {
  abierto: boolean;
  abrir: (opciones?: OpcionesAbrir) => void;
  cerrar: () => void;
};

const Ctx = createContext<JarvisContexto | null>(null);

/** Permite abrir y cerrar a Jarvis desde cualquier pantalla: `const { abrir } = useJarvis()`. */
export function useJarvis() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useJarvis debe usarse dentro de JarvisProvider");
  return c;
}

export default function JarvisProvider({ children }: { children: ReactNode }) {
  const [abierto, setAbierto] = useState(false);
  const [contextoManual, setContextoManual] = useState<string | undefined>(undefined);

  const abrir = useCallback((opciones?: OpcionesAbrir) => {
    setContextoManual(opciones?.contexto);
    setAbierto(true);
  }, []);
  const cerrar = useCallback(() => setAbierto(false), []);

  const valor = useMemo(() => ({ abierto, abrir, cerrar }), [abierto, abrir, cerrar]);

  return (
    <Ctx.Provider value={valor}>
      {children}
      <JarvisSheet abierto={abierto} contextoManual={contextoManual} onCerrar={cerrar} />
    </Ctx.Provider>
  );
}
