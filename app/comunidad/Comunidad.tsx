"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, Lock, RotateCw, X } from "lucide-react";
import { COMUNIDAD_DOMINIO, COMUNIDAD_URL } from "@/lib/comunidad";

const SEGUNDOS_PARA_AVISAR = 15;

/** Comunidad (MVP): la comunidad externa se muestra dentro de la app, con un marco tipo navegador. */
export default function Comunidad() {
  const [cargado, setCargado] = useState(false);
  const [lento, setLento] = useState(false);
  const [recarga, setRecarga] = useState(0);

  // Si tarda demasiado, se ofrece abrirla en el navegador
  useEffect(() => {
    if (cargado) return;
    const t = window.setTimeout(() => setLento(true), SEGUNDOS_PARA_AVISAR * 1000);
    return () => window.clearTimeout(t);
  }, [cargado, recarga]);

  function recargar() {
    setCargado(false);
    setLento(false);
    setRecarga((r) => r + 1);
  }

  const boton = "flex h-[44px] w-[44px] shrink-0 items-center justify-center text-[#10131C]";

  return (
    <div className="fixed inset-0 z-50 bg-[#0B1433]">
      <div className="mx-auto flex h-full max-w-[430px] flex-col bg-[#F4F6FB] text-[#10131C]">
        {/* Barra tipo navegador */}
        <header className="flex items-center gap-[4px] border-b border-[#E3E7EF] bg-white px-[8px] pb-[8px] pt-[36px]">
          <Link href="/" aria-label="Cerrar la comunidad y volver al Inicio" className={boton}>
            <X size={26} strokeWidth={2.2} />
          </Link>
          <div className="flex h-[36px] min-w-0 flex-1 items-center gap-[10px] rounded-full bg-[#F1F3F8] px-[14px]">
            <Lock size={16} strokeWidth={2.2} className="shrink-0 text-[#6B7385]" aria-label="Conexión segura" />
            <span className="truncate text-[14px] text-[#2B2F3A]">{COMUNIDAD_DOMINIO}</span>
          </div>
          <button type="button" onClick={recargar} aria-label="Recargar la comunidad" className={boton}>
            <RotateCw size={22} strokeWidth={2.2} />
          </button>
          <a
            href={COMUNIDAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir la comunidad en el navegador"
            className={boton}
          >
            <ExternalLink size={22} strokeWidth={2.2} />
          </a>
        </header>

        {/* Contenido */}
        <div className="relative flex-1">
          <iframe
            key={recarga}
            src={COMUNIDAD_URL}
            title="Comunidad Organic Room"
            onLoad={() => setCargado(true)}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads"
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full border-0 bg-[#F4F6FB]"
          />

          {!cargado && (
            <div
              role="status"
              className="pointer-events-none absolute inset-x-0 top-[40%] flex flex-col items-center gap-[10px] text-[13.5px] text-[#6B7385]"
            >
              <span className="h-[28px] w-[28px] animate-spin rounded-full border-[3px] border-[#D5DBE8] border-t-[#3DB5E6]" />
              Cargando la comunidad…
            </div>
          )}

          {lento && !cargado && (
            <div className="absolute inset-x-[16px] bottom-[16px] rounded-[16px] border border-[#E3E7EF] bg-white p-[14px] text-center shadow-lg">
              <p className="text-[13.5px] text-[#2B2F3A]">Está tardando más de lo normal.</p>
              <a
                href={COMUNIDAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-[8px] inline-flex h-[44px] items-center rounded-full bg-[#3DB5E6] px-[20px] text-[14px] font-bold text-[#0B1A44]"
              >
                Abrir en el navegador
              </a>
            </div>
          )}
        </div>

        <footer className="border-t border-[#E3E7EF] bg-white px-[16px] pb-[22px] pt-[14px] text-center text-[12.5px] text-[#6B7385]">
          Se abre dentro de la app · la X te devuelve al Inicio
        </footer>
      </div>
    </div>
  );
}
