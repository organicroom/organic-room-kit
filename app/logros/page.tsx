import Link from "next/link";
import { ChevronLeft, Flame, Heart, Lock, MessageCircle, Star, UserRound, Video, Volume1, type LucideIcon } from "lucide-react";
import Moneda from "@/components/Moneda";
import SkyBackground from "@/components/SkyBackground";
import { CATEGORIAS, logros, type IconoLogro, type Logro } from "@/lib/mock/logros";

export const metadata = { title: "Logros · Organic Room" };

const ICONOS: Record<IconoLogro, LucideIcon> = {
  racha: Flame,
  video: Video,
  conversacion: MessageCircle,
  paciente: UserRound,
  publicidad: Volume1,
  viral: Star,
  seguidores: Heart,
};

function TarjetaLogro({ logro, color }: { logro: Logro; color: string }) {
  const Icono = ICONOS[logro.icono];
  const { desbloqueado, avance } = logro;
  const pct = avance ? Math.min(100, (avance.hechos / avance.total) * 100) : 0;

  return (
    <li
      className={`flex h-[148px] flex-col items-center rounded-[18px] border px-[4px] pt-[14px] text-center ${
        desbloqueado ? "bg-[#0F1D4B]/95" : "border-[#1F2E5C]/80 bg-[#0A1030]/95"
      }`}
      style={desbloqueado ? { borderColor: `${color}99` } : undefined}
    >
      {/* Medalla */}
      <span
        className={`relative flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full ${
          desbloqueado ? "" : "border border-[#2C3D70]/80 bg-[#16224D]/90"
        }`}
        style={desbloqueado ? { background: color, boxShadow: `0 0 18px ${color}88` } : undefined}
      >
        {desbloqueado && <span className="absolute inset-[5px] rounded-full border-2 border-white/45" />}
        <Icono
          size={desbloqueado ? 22 : 21}
          strokeWidth={2}
          className={desbloqueado ? "relative text-[#0B1A44]" : "text-[#4A5E96]"}
        />
        {!desbloqueado && (
          <span className="absolute -bottom-[2px] -right-[4px] flex h-[19px] w-[19px] items-center justify-center rounded-full bg-[#0B1233]">
            <Lock size={11} strokeWidth={2.4} className="text-[#C9D6F0]" />
          </span>
        )}
      </span>

      {/* Nombre */}
      <p className="mt-[9px] text-[12.5px] font-bold leading-tight">{logro.linea1}</p>
      <p className="text-[11.5px] leading-tight text-[#C9D6F0]">{logro.linea2}</p>

      {/* Premio o avance */}
      <div className="mt-auto pb-[10px] w-full px-[8px]">
        {desbloqueado ? (
          <p className="flex items-center justify-center gap-[5px] text-[13px] font-bold text-[#FFC857]">
            <Moneda size={14} />+{logro.monedas}
          </p>
        ) : (
          avance && (
            <>
              <div
                role="progressbar"
                aria-valuenow={Math.round(pct)}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-[6px] w-full overflow-hidden rounded-full bg-[#1F2E5C]"
              >
                <div className="h-full rounded-full bg-[#3E5A99]" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-[5px] text-[11.5px] font-bold leading-none">
                {avance.hechos}/{avance.total}
              </p>
            </>
          )
        )}
      </div>
    </li>
  );
}

export default function Logros() {
  const total = logros.length;
  const desbloqueados = logros.filter((l) => l.desbloqueado).length;

  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[130px] pt-[40px]">
      <SkyBackground variante="anillo" oscuridad={0.35} />

      <header className="flex items-center justify-between">
        <div className="flex items-center gap-[2px]">
          <Link href="/" aria-label="Volver al Inicio" className="-ml-[12px] flex h-[44px] w-[44px] items-center justify-center">
            <ChevronLeft size={26} strokeWidth={2.2} />
          </Link>
          <h1 className="text-[26px] font-bold leading-none">Logros</h1>
        </div>
        <span className="text-[14.5px] font-bold text-[#C9D6F0]">
          {desbloqueados} de {total}
        </span>
      </header>

      {CATEGORIAS.map(({ clave, titulo, color }) => (
        <section key={clave} className="mt-[18px]" aria-labelledby={`h-${clave}`}>
          <h2 id={`h-${clave}`} className="mb-[10px] text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color }}>
            {titulo}
          </h2>
          <ul className="grid grid-cols-4 gap-[7px]">
            {logros
              .filter((l) => l.categoria === clave)
              .map((l) => (
                <TarjetaLogro key={l.id} logro={l} color={color} />
              ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
