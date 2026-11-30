"use client";

import { Check, ExternalLink, FileText, Upload, Wrench } from "lucide-react";
import { Aviso, useAviso } from "@/lib/useAviso";
import { estrategia, pdfSubido, plantillas } from "@/lib/mock/aprender";

export default function Herramientas() {
  const { texto, mostrar } = useAviso();

  return (
    <div role="tabpanel" id="panel-herramientas" aria-labelledby="tab-herramientas">
      {/* Estrategia */}
      <h2 className="mt-[20px] text-[17px] font-bold">Estrategia</h2>
      <ul className="mt-[8px] flex flex-col gap-[10px]">
        {estrategia.map((e) => (
          <li key={e.id} className="rounded-[20px] border border-[#FFC857]/55 bg-[#0B1A44]/95 px-[14px] pb-[10px] pt-[12px]">
            <div className="flex items-start gap-[12px]">
              <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#2A2F4A]">
                <Wrench size={18} strokeWidth={2} className="text-[#FFC857]" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-[17px] font-bold leading-tight">{e.titulo}</h3>
                <p className="truncate text-[12.5px] leading-tight text-[#C9D6F0]">{e.url}</p>
              </div>
              <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFC857]">
                Organic Room
              </span>
            </div>
            <div className="mt-[4px] flex items-center justify-between gap-[10px]">
              <p className="text-[13px] text-[#E6EEFF]">{e.detalle}</p>
              <a
                href={`https://${e.url}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir ${e.titulo} en otra pestaña`}
                className="flex h-[44px] shrink-0 items-center gap-[10px] rounded-full bg-[#3A3F55] px-[18px] text-[14.5px] font-bold text-[#FFC857]"
              >
                <ExternalLink size={17} strokeWidth={2.2} />
                Abrir
              </a>
            </div>
          </li>
        ))}

        {/* PDF subido */}
        <li className="rounded-[20px] border border-[#4CD9A0]/55 bg-[#0B1A44]/95 px-[14px] pb-[10px] pt-[12px]">
          <div className="flex items-start gap-[12px]">
            <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#14403F]">
              <FileText size={18} strokeWidth={2} className="text-[#4CD9A0]" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-[16px] font-bold leading-tight">{pdfSubido.titulo}</h3>
              <p className="text-[12.5px] leading-tight text-[#C9D6F0]">{pdfSubido.detalle}</p>
            </div>
            <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#4CD9A0]">
              <Check size={16} strokeWidth={3.2} className="text-[#0B1A44]" />
            </span>
          </div>
          <button
            type="button"
            onClick={() => mostrar("Subir archivos se activa cuando conectemos los archivos")}
            className="-mb-[4px] mt-[2px] flex h-[44px] items-center"
          >
            <span className="flex h-[34px] items-center gap-[8px] rounded-full bg-[#16285E] px-[14px] text-[13px] font-bold">
              <Upload size={15} strokeWidth={2.4} />
              Subir otra versión
            </span>
          </button>
        </li>
      </ul>

      {/* Plantillas */}
      <div className="mt-[20px] flex items-baseline justify-between">
        <h2 className="text-[17px] font-bold">Plantillas</h2>
        <span className="text-[12.5px] font-bold text-[#3DB5E6]">Para todos</span>
      </div>
      <ul className="mt-[8px] flex flex-col gap-[8px]">
        {plantillas.map((p) => (
          <li key={p.id} className="flex items-center gap-[12px] rounded-[18px] border border-[#3B5A9A]/55 bg-[#0B1A44]/95 py-[8px] pl-[14px] pr-[8px]">
            <FileText size={24} strokeWidth={1.8} className="shrink-0 text-[#3DB5E6]" />
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-[15.5px] font-bold leading-tight">{p.titulo}</h3>
              <p className="text-[12.5px] leading-tight text-[#C9D6F0]">{p.detalle}</p>
            </div>
            <button
              type="button"
              onClick={() => mostrar(`Descargar «${p.titulo}» se activa cuando conectemos los archivos`)}
              className="flex h-[44px] shrink-0 items-center px-[8px] text-[14px] font-bold text-[#3DB5E6]"
            >
              Descargar
            </button>
          </li>
        ))}
      </ul>

      <Aviso texto={texto} />
    </div>
  );
}
