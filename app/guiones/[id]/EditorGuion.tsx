"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, Ellipsis, Presentation } from "lucide-react";
import ChipSelector from "@/components/ChipSelector";
import { FormatChip, StatusChip } from "@/components/Chips";
import { ESTADOS, FORMATOS, type Estado, type Formato } from "@/lib/contenido";
import { diaYHora, fechaCorta } from "@/lib/fechas";
import { escribirLocal, leerLocal } from "@/lib/guardadoLocal";
import type { Contenido } from "@/lib/mock/contenidos";
import CuerpoGuion from "./CuerpoGuion";

type Propiedades = { titulo: string; formato: Formato; estado: Estado };

/** Editor de guion: barra superior, título, propiedades y texto libre. */
export default function EditorGuion({ contenido }: { contenido: Contenido }) {
  const [props, setProps] = useState<Propiedades>({
    titulo: contenido.titulo,
    formato: contenido.formato,
    estado: contenido.estado,
  });
  const cargado = useRef(false);
  const tituloRef = useRef<HTMLTextAreaElement>(null);
  const clave = `or-guion-${contenido.id}-props`;

  const conGuion = contenido.tipo === "Con guion";
  // Los yapping se saltan el estado Guion
  const estadosPosibles = conGuion ? ESTADOS : ESTADOS.filter((e) => e !== "Guion");

  // Al abrir: recuperar lo editado antes en este navegador
  useEffect(() => {
    const g = leerLocal<Propiedades>(clave);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga única desde el navegador
    if (g) setProps(g);
    cargado.current = true;
  }, [clave]);

  // Guardar cada cambio
  useEffect(() => {
    if (cargado.current) escribirLocal(clave, props);
  }, [clave, props]);

  // El título crece hacia abajo si es largo
  useEffect(() => {
    const t = tituloRef.current;
    if (!t) return;
    t.style.height = "auto";
    t.style.height = `${t.scrollHeight}px`;
  }, [props.titulo]);

  const cambiar = (p: Partial<Propiedades>) => setProps((prev) => ({ ...prev, ...p }));

  return (
    <>
      {/* Barra superior */}
      <div className="flex items-center justify-between">
        <Link href="/guiones" aria-label="Volver a Guiones" className="-ml-[12px] flex h-[44px] w-[44px] items-center justify-center">
          <ChevronLeft size={26} strokeWidth={2.2} />
        </Link>
        <div className="flex items-center gap-[6px]">
          <Link
            href={`/grabar?guion=${contenido.id}`}
            className="flex h-[32px] items-center gap-[8px] rounded-full bg-[#16306A]/90 px-[12px] text-[13px] font-semibold text-[#3DB5E6]"
          >
            <Presentation size={18} strokeWidth={2} />
            Grabar
          </Link>
          <button type="button" aria-label="Más opciones" className="-mr-[10px] flex h-[44px] w-[44px] items-center justify-center">
            <Ellipsis size={24} strokeWidth={2.6} />
          </button>
        </div>
      </div>

      {/* Tipo y título */}
      <p
        className={`mt-[12px] text-[9.5px] font-semibold uppercase tracking-[0.16em] ${
          conGuion ? "text-[#3DB5E6]" : "text-[#A9B4C8]"
        }`}
      >
        {contenido.tipo}
      </p>
      <textarea
        ref={tituloRef}
        value={props.titulo}
        onChange={(e) => cambiar({ titulo: e.target.value.replace(/\n/g, " ") })}
        rows={1}
        aria-label="Título"
        placeholder="Sin título"
        className="mt-[4px] block w-full resize-none overflow-hidden bg-transparent text-[22px] font-bold leading-[1.25] text-white caret-[#3DB5E6] outline-none placeholder:text-white/30"
      />

      {/* Propiedades */}
      <dl className="mt-[10px] grid grid-cols-[94px_1fr] gap-y-[6px] text-[12.5px]">
        <dt className="flex h-[24px] items-center text-[#A9BCE0]">Formato</dt>
        <dd className="flex h-[24px] items-center">
          <ChipSelector
            etiqueta="Formato"
            valor={props.formato}
            opciones={FORMATOS}
            onChange={(formato) => cambiar({ formato })}
            render={(f) => <FormatChip formato={f} />}
          />
        </dd>

        <dt className="flex h-[24px] items-center text-[#A9BCE0]">Estado</dt>
        <dd className="flex h-[24px] items-center">
          <ChipSelector
            etiqueta="Estado"
            valor={props.estado}
            opciones={estadosPosibles}
            onChange={(estado) => cambiar({ estado })}
            render={(e) => <StatusChip estado={e} />}
          />
        </dd>

        <dt className="flex h-[24px] items-center text-[#A9BCE0]">Creado</dt>
        <dd className="flex h-[24px] items-center">{fechaCorta(contenido.creado)}</dd>

        <dt className="flex h-[24px] items-center text-[#A9BCE0]">Grabar</dt>
        <dd className="flex h-[24px] items-center">
          {contenido.grabar ? diaYHora(contenido.grabar) : <span className="text-[#A9BCE0]/70">Sin agendar</span>}
        </dd>
      </dl>

      <hr className="mt-[18px] border-[#3B5A9A]/80" />

      {/* Texto libre */}
      <div className="mt-[10px]">
        <Suspense fallback={<div className="min-h-[240px]" />}>
          <CuerpoGuion id={contenido.id} cuerpoInicial={contenido.cuerpo ?? ""} />
        </Suspense>
      </div>
    </>
  );
}
