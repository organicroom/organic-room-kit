import Link from "next/link";
import { Check, CircleDot, LayoutGrid } from "lucide-react";
import ProgressBar from "@/components/ProgressBar";
import SkyBackground from "@/components/SkyBackground";
import { conGuion, diaGrabacion, yapping } from "@/lib/mock/grabacion";

export const metadata = { title: "Día de grabación · Organic Room" };

function CheckVerde() {
  return (
    <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#4CD9A0]">
      <Check size={16} strokeWidth={3.2} className="text-[#0B1A44]" />
    </span>
  );
}

export default function DiaDeGrabacion() {
  const grabadosConGuion = conGuion.filter((c) => c.grabado).length;
  const grabadosYapping = yapping.filter((y) => y.grabado).length;
  const grabados = grabadosConGuion + grabadosYapping;
  const total = diaGrabacion.metaConGuion + diaGrabacion.metaYapping;
  const pct = Math.floor((grabados / total) * 100);

  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[130px] pt-[36px]">
      <SkyBackground variante="anillo" oscuridad={0.4} />

      <header>
        <h1 className="text-[26px] font-bold leading-none">Día de grabación</h1>
        <p className="mt-[6px] text-[13px] text-[#A9BCE0]">{diaGrabacion.cuando}</p>
      </header>

      {/* Avance del día */}
      <section className="mt-[18px]">
        <div className="flex items-baseline justify-between">
          <p className="text-[15px] font-bold">
            {grabados} de {total} grabados
          </p>
          <span className="text-[14px] font-bold text-[#FFC857]">{pct}%</span>
        </div>
        <ProgressBar value={pct} height={11} className="mt-[7px]" />
      </section>

      {/* Con guion */}
      <section className="mt-[22px]" aria-labelledby="h-con-guion">
        <div className="flex items-baseline justify-between">
          <h2 id="h-con-guion" className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#3DB5E6]">
            Con guion · listos para grabar
          </h2>
          <span className="text-[13px] font-bold">
            {grabadosConGuion}/{diaGrabacion.metaConGuion}
          </span>
        </div>
        <ul className="mt-[8px] flex flex-col gap-[8px]">
          {conGuion.map((c) => (
            <li
              key={c.id}
              className="flex items-center gap-[12px] rounded-[16px] border border-[#3DB5E6]/50 bg-[#12305E]/90 py-[10px] pl-[12px] pr-[10px]"
            >
              {c.grabado ? (
                <CheckVerde />
              ) : (
                <span className="h-[26px] w-[26px] shrink-0 rounded-full border-2 border-[#8FA3C8]" />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-bold leading-tight">{c.titulo}</p>
                <p className="text-[12.5px] leading-tight text-[#A9BCE0]">
                  {c.formato} · {c.grabado ? "Grabado" : "Por grabar"}
                </p>
              </div>
              <Link
                href={`/guiones/${c.id}`}
                className="flex h-[44px] w-[74px] shrink-0 items-center justify-center rounded-full bg-[#1F4A78]/80 text-[14px] font-bold"
              >
                Ver
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Yapping */}
      <section className="mt-[22px]" aria-labelledby="h-yapping">
        <div className="flex items-baseline justify-between">
          <h2 id="h-yapping" className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#A9B4C8]">
            Yapping · sin guion
          </h2>
          <span className="text-[13px] font-bold">
            {grabadosYapping}/{diaGrabacion.metaYapping}
          </span>
        </div>
        <ul className="mt-[8px] flex flex-col gap-[8px]">
          {yapping.map((y) =>
            y.grabado ? (
              <li
                key={y.numero}
                className="flex items-center gap-[12px] rounded-[16px] border border-[#4A5470]/70 bg-[#1B2136]/95 py-[10px] pl-[12px] pr-[10px]"
              >
                <CheckVerde />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-bold leading-tight">{y.titulo}</p>
                  <p className="text-[12.5px] leading-tight text-[#A9BCE0]">{y.formato} · Grabado</p>
                </div>
              </li>
            ) : (
              <li
                key={y.numero}
                className="flex items-center gap-[12px] rounded-[16px] border-[1.5px] border-dashed border-[#6B7691]/80 bg-[#1B2136]/80 py-[10px] pl-[12px] pr-[8px]"
              >
                <span className="h-[26px] w-[26px] shrink-0 rounded-full border-2 border-[#8FA3C8]" />
                <p className="min-w-0 flex-1 truncate text-[14.5px] text-[#C9D6F0]">
                  Yapping {y.numero} · sin tema todavía
                </p>
                <Link
                  href="/grabar/matriz"
                  className="flex h-[44px] w-[94px] shrink-0 items-center justify-center gap-[8px] rounded-full bg-[#16306A]/80 text-[14px] font-bold text-[#3DB5E6]"
                >
                  <LayoutGrid size={17} strokeWidth={2.2} />
                  Matriz
                </Link>
              </li>
            ),
          )}
        </ul>
      </section>

      {/* Abrir cámara (deja espacio a Jarvis a la derecha) */}
      <Link
        href="/grabar/camara"
        className="mt-[18px] flex h-[52px] w-[calc(100%-66px)] items-center justify-center gap-[12px] rounded-[18px] bg-[#FF5A6E] text-[17px] font-bold text-white shadow-[0_0_20px_rgba(255,90,110,0.3)] active:scale-[0.99]"
      >
        <CircleDot size={24} strokeWidth={2.4} />
        Abrir cámara
      </Link>
    </main>
  );
}
