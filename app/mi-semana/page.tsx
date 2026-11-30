import Link from "next/link";
import { Bell, Check, CircleDot, Pencil, Scissors } from "lucide-react";
import ProgressBar from "@/components/ProgressBar";
import SkyBackground from "@/components/SkyBackground";
import { DIAS_SEMANA, avanceSemana, configSemana, recordatorio, semana } from "@/lib/mock/semana";

export const metadata = { title: "Mi semana · Organic Room" };

const INICIALES = ["L", "M", "M", "J", "V", "S", "D"];

function pct(hechos: number, total: number) {
  return total > 0 ? Math.floor((hechos / total) * 100) : 0;
}

/** "Lunes 19:00" o "Hoy 19:00" si es el día de hoy. */
function cuando(dia: (typeof DIAS_SEMANA)[number], hora: string) {
  return DIAS_SEMANA.indexOf(dia) === semana.hoy ? `Hoy ${hora}` : `${dia} ${hora}`;
}

export default function MiSemana() {
  const { guionar, grabar, editar } = configSemana;
  const av = avanceSemana;
  const iconoDia: Record<number, "guionar" | "grabar" | "editar"> = {
    [DIAS_SEMANA.indexOf(guionar.dia)]: "guionar",
    [DIAS_SEMANA.indexOf(grabar.dia)]: "grabar",
    [DIAS_SEMANA.indexOf(editar.dia)]: "editar",
  };
  const hechosTotal = av.guionar.hechos + av.grabar.hechos + av.editar.hechos;
  const total = av.guionar.total + av.grabar.total + av.editar.total;
  const guionarListo = av.guionar.hechos >= av.guionar.total;

  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[130px] pt-[36px]">
      <SkyBackground variante="anillo" oscuridad={0.4} />

      {/* Título */}
      <header className="flex items-start justify-between">
        <div>
          <h1 className="text-[26px] font-bold leading-none">Mi semana</h1>
          <p className="mt-[6px] text-[13px] text-[#A9BCE0]">{semana.rango}</p>
        </div>
        <Link
          href="/mi-semana/configurar"
          className="flex h-[44px] items-center rounded-full border border-[#3B5A9A]/60 bg-[#0B1A44]/80 px-[22px] text-[13.5px] font-bold text-[#3DB5E6]"
        >
          Editar
        </Link>
      </header>

      {/* Días de la semana */}
      <ol className="mt-[14px] grid grid-cols-7 gap-[6px]">
        {semana.numeros.map((n, i) => {
          const hoy = i === semana.hoy;
          const icono = iconoDia[i];
          return (
            <li
              key={n}
              aria-current={hoy ? "date" : undefined}
              className={`flex h-[70px] flex-col items-center justify-center gap-[2px] rounded-[14px] border ${
                hoy
                  ? "border-[#FF5A6E] border-[2px] bg-[#2A1A38]"
                  : "border-[#3B5A9A]/55 bg-[#0B1A44]/90"
              }`}
            >
              <span className="text-[11.5px] leading-none text-[#C9D6F0]">{INICIALES[i]}</span>
              <span className="text-[19px] font-bold leading-[1.3]">{n}</span>
              <span className="flex h-[16px] items-center">
                {hoy ? (
                  <CircleDot size={16} strokeWidth={2.6} className="text-[#FF5A6E]" />
                ) : icono === "guionar" ? (
                  <Pencil size={14} strokeWidth={2.2} className="text-[#B58CFF]" />
                ) : icono === "editar" ? (
                  <Scissors size={14} strokeWidth={2.2} className="text-[#4CD9A0]" />
                ) : null}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Sistema de la semana */}
      <div className="mt-[18px] flex items-baseline justify-between">
        <h2 className="text-[16px] font-bold">Tu sistema de la semana</h2>
        <span className="text-[12.5px] text-[#A9BCE0]">
          {hechosTotal} de {total}
        </span>
      </div>

      <div className="mt-[8px] flex flex-col gap-[10px]">
        {/* Guionar */}
        <section className="rounded-[18px] border border-[#B58CFF]/50 bg-[#0B1A44]/95 px-[16px] pb-[14px] pt-[14px]">
          <div className="flex items-center gap-[12px]">
            <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#2A2A66]">
              <Pencil size={19} strokeWidth={2.2} className="text-[#B58CFF]" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-[17px] font-bold leading-tight">Guionar</h3>
              <p className="text-[12.5px] leading-tight text-[#A9BCE0]">
                {cuando(guionar.dia, guionar.hora)}
                {guionarListo ? " · Hecho" : ""}
              </p>
            </div>
            {guionarListo && (
              <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#4CD9A0]">
                <Check size={16} strokeWidth={3.2} className="text-[#0B1A44]" />
              </span>
            )}
          </div>
          <div className="mt-[10px] flex items-baseline justify-between">
            <p className="text-[14px] font-semibold">
              {av.guionar.hechos} de {av.guionar.total} guiones listos
            </p>
            <span className="text-[14px] font-bold text-[#FFC857]">{pct(av.guionar.hechos, av.guionar.total)}%</span>
          </div>
          <ProgressBar value={pct(av.guionar.hechos, av.guionar.total)} variant="verde" height={11} className="mt-[7px]" />
        </section>

        {/* Grabar */}
        <section className="rounded-[18px] border border-[#FF5A6E]/55 bg-[#1D1534]/95 px-[16px] pb-[14px] pt-[14px]">
          <div className="flex items-center gap-[12px]">
            <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#3A1D3F]">
              <CircleDot size={21} strokeWidth={2.4} className="text-[#FF5A6E]" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-[17px] font-bold leading-tight">Grabar</h3>
              <p className="text-[12.5px] leading-tight text-[#A9BCE0]">
                {cuando(grabar.dia, grabar.hora)} · En curso
              </p>
            </div>
          </div>
          <div className="mt-[10px] flex items-baseline justify-between">
            <p className="text-[14px] font-semibold">
              {av.grabar.hechos} de {av.grabar.total} videos grabados
            </p>
            <span className="text-[14px] font-bold text-[#FFC857]">{pct(av.grabar.hechos, av.grabar.total)}%</span>
          </div>
          <ProgressBar value={pct(av.grabar.hechos, av.grabar.total)} height={11} className="mt-[7px]" />
          <div className="mt-[14px] flex items-center gap-[14px]">
            <Link
              href="/grabar"
              className="flex h-[44px] w-[46%] shrink-0 items-center justify-center gap-[10px] rounded-[12px] bg-[#FF5A6E] text-[14.5px] font-bold text-white"
            >
              <CircleDot size={20} strokeWidth={2.6} />
              Ir a grabar
            </Link>
            <p className="text-[12px] leading-snug">
              <span className="block text-[#FF8FA0]">Faltan {av.grabar.faltanYapping} yapping</span>
              <span className="block text-[#C9D6F0]">Elige tema en la matriz</span>
            </p>
          </div>
        </section>

        {/* Editar y programar */}
        <section className="rounded-[18px] border border-[#4CD9A0]/45 bg-[#0B1A44]/95 px-[16px] pb-[14px] pt-[14px]">
          <div className="flex items-center gap-[12px]">
            <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#14403F]">
              <Scissors size={19} strokeWidth={2.2} className="text-[#4CD9A0]" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-[17px] font-bold leading-tight">Editar y programar</h3>
              <p className="text-[12.5px] leading-tight text-[#A9BCE0]">{cuando(editar.dia, editar.hora)}</p>
            </div>
          </div>
          <div className="mt-[10px] flex items-baseline justify-between">
            <p className="text-[14px] font-semibold">
              {av.editar.hechos} de {av.editar.total} editados y programados
            </p>
            <span className="text-[14px] font-bold text-[#FFC857]">{pct(av.editar.hechos, av.editar.total)}%</span>
          </div>
          <ProgressBar value={pct(av.editar.hechos, av.editar.total)} height={11} className="mt-[7px]" />
        </section>

        {/* Recordatorio (deja espacio a Jarvis a la derecha) */}
        <div className="flex w-[calc(100%-66px)] items-center gap-[14px] rounded-[16px] border border-[#3B5A9A]/55 bg-[#0B1A44]/95 px-[16px] py-[12px]">
          <Bell size={22} strokeWidth={1.9} className="shrink-0 text-[#3DB5E6]" />
          <div className="min-w-0">
            <p className="text-[13.5px] font-bold leading-tight text-[#3DB5E6]">{recordatorio.titulo}</p>
            <p className="mt-[2px] text-[12.5px] leading-tight text-[#E6EEFF]">{recordatorio.detalle}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
