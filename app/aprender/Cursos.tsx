import Link from "next/link";
import { Check, Play } from "lucide-react";
import ProgressBar from "@/components/ProgressBar";
import Silueta from "@/components/Silueta";
import { continuar, cursos } from "@/lib/mock/aprender";

export default function Cursos() {
  return (
    <div role="tabpanel" id="panel-cursos" aria-labelledby="tab-cursos">
      {/* Continúa donde quedaste */}
      <h2 className="mt-[20px] text-[17px] font-bold">Continúa donde quedaste</h2>
      <Link
        href="/aprender/leccion"
        className="mt-[8px] block rounded-[22px] border border-[#3DB5E6]/55 bg-[#0B1A44]/95 p-[12px] active:scale-[0.99]"
      >
        <div
          className="relative flex h-[112px] items-center overflow-hidden rounded-[14px] pl-[16px]"
          style={{ background: "linear-gradient(115deg, #2F6BFF 0%, #2FA0FF 55%, #2FD0FF 100%)" }}
        >
          <Silueta className="absolute bottom-0 right-[16px] h-[100px] w-[100px]" />
          <p className="relative max-w-[150px] text-[15.5px] font-bold leading-[1.15] text-white">{continuar.banner}</p>
          <span className="relative ml-[8px] flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#EAF4FF]">
            <Play size={17} className="ml-[2px] fill-[#0B1A44] text-[#0B1A44]" />
          </span>
        </div>
        <p className="mt-[10px] text-[12.5px] text-[#C9D6F0]">
          {continuar.curso} · Módulo {continuar.modulo}
        </p>
        <p className="text-[16px] font-bold leading-tight">
          Lección {continuar.leccion}: {continuar.titulo}
        </p>
        <div className="mt-[6px] flex items-center justify-between">
          <ProgressBar value={continuar.porcentaje} height={6} className="!w-[72%]" />
          <span className="text-[13.5px] font-bold text-[#FFC857]">{continuar.porcentaje}%</span>
        </div>
      </Link>

      {/* Tus cursos */}
      <h2 className="mt-[20px] text-[17px] font-bold">Tus cursos</h2>
      <ul className="mt-[8px] flex flex-col gap-[10px]">
        {cursos.map((c) => {
          const hecho = c.porcentaje >= 100;
          return (
            <li key={c.id} className="flex items-center gap-[12px] rounded-[18px] border border-[#3B5A9A]/55 bg-[#0B1A44]/95 p-[10px] pr-[14px]">
              <div
                className="relative h-[52px] w-[72px] shrink-0 overflow-hidden rounded-[10px]"
                style={{ background: `linear-gradient(135deg, ${c.portada[0]}, ${c.portada[1]})` }}
              >
                <Silueta className="absolute bottom-0 right-[4px] h-[44px] w-[44px]" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-[15.5px] font-bold leading-tight">{c.titulo}</h3>
                <p className="mt-[2px] flex items-baseline gap-[6px] text-[13px] text-[#C9D6F0]">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                      c.plan === "Profesional" ? "text-[#B58CFF]" : "text-[#3DB5E6]"
                    }`}
                  >
                    {c.plan}
                  </span>
                  · {c.lecciones} lecciones
                </p>
                {!hecho && (
                  <div className="mt-[6px] flex items-center justify-between">
                    <ProgressBar value={c.porcentaje} height={6} className="!w-[72%]" />
                    <span className="text-[13px] font-bold">{c.porcentaje}%</span>
                  </div>
                )}
              </div>
              {hecho && (
                <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#4CD9A0]">
                  <Check size={16} strokeWidth={3.2} className="text-[#0B1A44]" />
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
