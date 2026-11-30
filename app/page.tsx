import Image from "next/image";
import {
  BarChart3,
  Bell,
  Flame,
  Gift,
  Key,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import LobbyButton from "@/components/LobbyButton";
import Moneda from "@/components/Moneda";
import ProgressBar from "@/components/ProgressBar";
import {
  NIVELES,
  avisosPendientes,
  bloqueDeHoy,
  llaveProximoNivel,
  usuario,
} from "@/lib/mock/inicio";

export default function Inicio() {
  const nivel = NIVELES[usuario.nivel - 1];
  const xpPct = (usuario.xp / nivel.xpMeta) * 100;
  const hoyPct = Math.floor((bloqueDeHoy.hechos / bloqueDeHoy.total) * 100);

  return (
    <main className="relative isolate mx-auto flex min-h-dvh max-w-[430px] flex-col overflow-hidden pb-[96px]">
      {/* Fondo: cielo estrellado + anillo + nubes */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px]">
        <Image
          src="/fondo-cielo.png"
          alt=""
          width={1084}
          height={1451}
          preload
          className="absolute left-1/2 top-[-170px] w-[650px] max-w-none -translate-x-[48%]"
        />
        <div className="absolute inset-0 bg-[#071233]/15" />
        <div className="absolute inset-x-0 bottom-0 h-[200px] bg-gradient-to-b from-transparent to-[#071233]" />
      </div>

      {/* Encabezado: avatar, nombre, racha y monedas */}
      <header className="px-[15px] pt-[43px]">
        <div className="flex items-center gap-[10px]">
          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#3DB5E6] text-[14px] font-bold text-[#0B1A44]">
            {usuario.iniciales}
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-[16.5px] font-bold leading-tight">{usuario.nombre}</h1>
            <p className="truncate text-[12.5px] leading-tight text-[#A9BCE0]">
              {usuario.profesion} · Nivel {usuario.nivel}
            </p>
          </div>
          <div className="flex shrink-0 gap-[7px]">
            <div className="flex h-[30px] min-w-[58px] items-center justify-between gap-2 rounded-full border border-[#3B5A9A]/50 bg-[#0B1A44]/90 px-3">
              <Flame size={17} className="fill-[#FF8A3D] text-[#FF8A3D]" />
              <span className="text-[13px] font-bold">{usuario.racha}</span>
            </div>
            <div className="flex h-[30px] min-w-[80px] items-center gap-2 rounded-full border border-[#3B5A9A]/50 bg-[#0B1A44]/90 px-3">
              <Moneda />
              <span className="text-[13px] font-bold">{usuario.monedas}</span>
            </div>
          </div>
        </div>

        {/* Nivel y barra de XP */}
        <div className="mt-[17px] flex items-baseline justify-between px-[1px]">
          <span className="text-[12.5px] font-bold">{nivel.nombre}</span>
          <span className="text-[11.5px] text-[#A9BCE0]">
            {usuario.xp} / {nivel.xpMeta} XP
          </span>
        </div>
        <ProgressBar value={xpPct} variant="solid" height={6} className="mt-[8px]" />
      </header>

      {/* Escenario: isla al centro y botones a los costados */}
      <section className="relative h-[410px] shrink-0">
        {/* Isla sin fondo (PNG transparente). Su punta cae justo sobre el anillo del cielo. */}
        <Image
          src={`/islas/nivel-${usuario.nivel}.png`}
          alt={`Tu consulta: ${nivel.nombre}`}
          width={1084}
          height={1451}
          preload
          sizes="400px"
          className="absolute left-1/2 top-[-49px] w-[400px] max-w-none -translate-x-1/2 drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
        />

        <div className="absolute left-[5px] top-[26px] flex flex-col gap-[22px]">
          <LobbyButton href="/misiones" label="Misiones" icon={Target} badge={avisosPendientes.misiones} />
          <LobbyButton href="/logros" label="Logros" icon={Trophy} />
          <LobbyButton href="/avances" label="Avances" icon={BarChart3} />
        </div>
        <div className="absolute right-[5px] top-[26px] flex flex-col gap-[22px]">
          <LobbyButton href="/avisos" label="Avisos" icon={Bell} badge={avisosPendientes.avisos} />
          <LobbyButton href="/premios" label="Premios" icon={Gift} />
          <LobbyButton href="/comunidad" label="Comunidad" icon={Users} />
        </div>
      </section>

      {/* Empuja las tarjetas hacia abajo en pantallas altas */}
      <div className="flex-1" />

      {/* Tarjetas inferiores (dejan espacio a la derecha para Jarvis) */}
      <div className="flex w-[calc(100%-80px)] flex-col gap-[11px] pl-[16px]">
        {/* Llave del próximo nivel */}
        <div className="flex items-center gap-[10px] rounded-[18px] border border-[#3B5A9A]/60 bg-[#0B1A44]/95 px-[13px] py-[12px]">
          <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#16306A]">
            <Key size={20} strokeWidth={2.2} className="text-[#3DB5E6]" />
          </span>
          <div className="min-w-0">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#3DB5E6]">
              Próximo nivel · {llaveProximoNivel.nombreNivel}
            </p>
            <p className="mt-[2px] text-[15px] font-bold leading-tight">{llaveProximoNivel.titulo}</p>
            <p className="text-[12px] leading-tight text-[#A9BCE0]">
              {llaveProximoNivel.detalle} · {llaveProximoNivel.hechas} de {llaveProximoNivel.total}
            </p>
          </div>
        </div>

        {/* Bloque de hoy */}
        <div className="rounded-[18px] border border-[#FF5A6E]/60 bg-[#0B1A44]/95 px-[16px] pb-[14px] pt-[12px]">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-[7px] text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#FF7A8A]">
              <span className="h-[10px] w-[10px] rounded-full bg-[#FF5A6E] shadow-[0_0_8px_rgba(255,90,110,0.8)]" />
              Hoy · {bloqueDeHoy.tipo}
            </p>
            <span className="text-[12.5px] font-bold text-[#D6E4FF]">{bloqueDeHoy.hora}</span>
          </div>
          <div className="mt-[4px] flex items-baseline justify-between">
            <p className="text-[15px] font-bold">
              {bloqueDeHoy.hechos} de {bloqueDeHoy.total} {bloqueDeHoy.unidad}
            </p>
            <span className="text-[15px] font-bold text-[#FFC857]">{hoyPct}%</span>
          </div>
          <ProgressBar value={hoyPct} height={9} className="mt-[9px]" />
        </div>
      </div>
    </main>
  );
}
