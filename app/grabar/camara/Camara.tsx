"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ImageIcon, Lightbulb, RefreshCw, TextAlignStart, Upload, X } from "lucide-react";
import { LIMITE_TOMA, guionEnPantalla, ideaPorDefecto } from "@/lib/mock/grabacion";

type Modo = "yapping" | "conGuion";

function mmss(seg: number) {
  return `${String(Math.floor(seg / 60)).padStart(2, "0")}:${String(seg % 60).padStart(2, "0")}`;
}

const RADIO = 48;
const CIRCUNFERENCIA = 2 * Math.PI * RADIO;

/** Pantalla de cámara (simulada): silueta, cronómetro y botón de grabar. */
export default function Camara() {
  const router = useRouter();
  const tema = useSearchParams().get("tema");

  const [modo, setModo] = useState<Modo>("yapping");
  const [grabando, setGrabando] = useState(false);
  const [segundos, setSegundos] = useState(0);
  const [girada, setGirada] = useState(false);
  const [luz, setLuz] = useState(false);
  const [verGuion, setVerGuion] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const avisoTimer = useRef<number | undefined>(undefined);

  // Cronómetro: sube de a un segundo mientras se graba
  useEffect(() => {
    if (!grabando) return;
    const t = window.setInterval(() => setSegundos((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [grabando]);

  // Al llegar al límite de la toma, se detiene sola
  useEffect(() => {
    if (grabando && segundos >= LIMITE_TOMA) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- detener la toma al llegar al tiempo máximo
      setGrabando(false);
    }
  }, [grabando, segundos]);

  useEffect(() => () => window.clearTimeout(avisoTimer.current), []);

  function mostrarAviso(texto: string) {
    setAviso(texto);
    window.clearTimeout(avisoTimer.current);
    avisoTimer.current = window.setTimeout(() => setAviso(null), 2400);
  }

  function alternarGrabacion() {
    if (!grabando && segundos > 0) setSegundos(0);
    setGrabando((g) => !g);
  }

  const conGuion = modo === "conGuion";
  const titulo = conGuion ? ideaPorDefecto.conGuion : (tema ?? ideaPorDefecto.yapping);
  const progreso = Math.min(1, segundos / LIMITE_TOMA);
  const hayToma = grabando || segundos > 0;

  const lateral = (activo: boolean) =>
    `flex h-[44px] w-[44px] items-center justify-center rounded-full border transition ${
      activo ? "border-[#3DB5E6] bg-[#3DB5E6]/25 text-[#3DB5E6]" : "border-white/5 bg-[#10172E]/85 text-white"
    }`;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#0B1433]">
      <div className="relative mx-auto h-full max-w-[430px] overflow-hidden bg-gradient-to-b from-[#1B2A57] via-[#16224A] to-[#0B1433]">
        {/* Imagen simulada de la cámara */}
        <div aria-hidden className={`absolute inset-0 transition-transform ${girada ? "-scale-x-100" : ""}`}>
          <div className="absolute left-0 top-[170px] h-[270px] w-[120px] bg-[#27386B]/40" />
          <div className="absolute right-0 top-[140px] h-[260px] w-[150px] bg-[#27386B]/30" />
          <div className="absolute left-1/2 top-[251px] h-[157px] w-[129px] -translate-x-1/2 rounded-[50%] border-[1.5px] border-[#7596C4]/70 bg-gradient-to-b from-[#465A8B] to-[#2C3A68]" />
          <div className="absolute left-1/2 top-[390px] h-[42px] w-[46px] -translate-x-1/2 bg-[#3B4C7D]" />
          <div className="absolute bottom-[-80px] left-1/2 h-[480px] w-[308px] -translate-x-1/2 rounded-t-[50%] bg-gradient-to-b from-[#465A8B] to-[#2C3A68]" />
          {luz && <div className="absolute inset-0 bg-[#FFE9B0]/15" />}
        </div>

        {/* Cerrar y modo */}
        <div className="absolute inset-x-0 top-[48px] flex items-center justify-center">
          <Link href="/grabar" aria-label="Cerrar la cámara" className="absolute left-[8px] flex h-[44px] w-[44px] items-center justify-center">
            <X size={26} strokeWidth={2.4} />
          </Link>
          <div role="group" aria-label="Tipo de video" className="flex h-[34px] items-center rounded-full bg-[#0A0F25]/85 p-[3px]">
            {(
              [
                ["yapping", "Yapping"],
                ["conGuion", "Con guion"],
              ] as const
            ).map(([valor, texto]) => (
              <button
                key={valor}
                type="button"
                aria-pressed={modo === valor}
                disabled={grabando}
                onClick={() => setModo(valor)}
                className={`h-[28px] rounded-full px-[18px] text-[14px] font-semibold transition ${
                  modo === valor ? "bg-[#FF8FB8] font-bold text-[#4A1230]" : "text-white"
                }`}
              >
                {texto}
              </button>
            ))}
          </div>
        </div>

        {/* Idea que se graba */}
        <div className="absolute left-[20px] right-[70px] top-[100px] rounded-[18px] bg-[#0A0F25]/85 px-[14px] py-[8px]">
          <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${conGuion ? "text-[#B58CFF]" : "text-[#FF8FB8]"}`}>
            {conGuion ? "Guion" : "Idea"}
          </p>
          <p className="truncate text-[14.5px] font-bold leading-tight">{titulo}</p>
        </div>

        {/* Botones de la derecha */}
        <div className="absolute right-[17px] top-[152px] flex flex-col items-center gap-[10px]">
          {(
            [
              ["Girar", <RefreshCw key="g" size={20} strokeWidth={2.2} />, girada, () => setGirada((v) => !v)],
              ["Luz", <Lightbulb key="l" size={20} strokeWidth={2.2} />, luz, () => setLuz((v) => !v)],
              ["Guion", <TextAlignStart key="t" size={20} strokeWidth={2.2} />, verGuion, () => setVerGuion((v) => !v)],
            ] as const
          ).map(([nombre, icono, activo, accion]) => (
            <button key={nombre} type="button" aria-pressed={activo} onClick={accion} className="flex flex-col items-center gap-[2px]">
              <span className={lateral(activo)}>{icono}</span>
              <span className="text-[12px] leading-none">{nombre}</span>
            </button>
          ))}
        </div>

        {/* Guion en pantalla */}
        {verGuion && (
          <div className="absolute inset-x-[20px] top-[300px] max-h-[220px] overflow-y-auto rounded-[16px] bg-[#0A0F25]/90 p-[14px] text-[13px] leading-snug">
            {conGuion ? (
              <ul className="flex flex-col gap-[8px]">
                {guionEnPantalla.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            ) : (
              <p className="text-[#C9D6F0]">Este yapping no lleva guion: habla con naturalidad sobre el tema.</p>
            )}
          </div>
        )}

        {/* Cronómetro */}
        {hayToma && (
          <div className="absolute inset-x-0 bottom-[220px] flex justify-center">
            <span className="flex h-[28px] items-center gap-[7px] rounded-full bg-[#FF5A6E] px-[12px] text-[13px] font-bold">
              <span className={`h-[8px] w-[8px] rounded-full bg-white ${grabando ? "animate-pulse" : ""}`} />
              {mmss(segundos)} / {mmss(LIMITE_TOMA).replace(/^0/, "")}
            </span>
          </div>
        )}

        {/* Controles de abajo */}
        <div className="absolute inset-x-0 bottom-[68px] flex items-center justify-between px-[44px]">
          <button type="button" onClick={() => mostrarAviso("La galería se conecta cuando activemos los archivos")} className="flex w-[64px] flex-col items-center gap-[6px]">
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#10172E]/85">
              <ImageIcon size={22} strokeWidth={2} />
            </span>
            <span className="text-[12.5px] leading-none">Galería</span>
          </button>

          <button
            type="button"
            onClick={alternarGrabacion}
            aria-label={grabando ? "Detener grabación" : "Empezar a grabar"}
            className="relative flex h-[90px] w-[90px] items-center justify-center"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="50" cy="50" r={RADIO} fill="none" stroke="#8993AF" strokeOpacity="0.75" strokeWidth="4.5" />
              <circle
                cx="50"
                cy="50"
                r={RADIO}
                fill="none"
                stroke="#FF5A6E"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray={CIRCUNFERENCIA}
                strokeDashoffset={CIRCUNFERENCIA * (1 - progreso)}
              />
            </svg>
            <span className={`bg-[#FF5A6E] transition-all ${grabando ? "h-[32px] w-[32px] rounded-[8px]" : "h-[62px] w-[62px] rounded-full"}`} />
          </button>

          <button type="button" onClick={() => mostrarAviso("Subir un video crudo se conecta cuando activemos los archivos")} className="flex w-[64px] flex-col items-center gap-[6px]">
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#10172E]/85">
              <Upload size={22} strokeWidth={2} />
            </span>
            <span className="whitespace-nowrap text-[12.5px] leading-none">Subir crudo</span>
          </button>
        </div>

        {hayToma && !grabando ? (
          <div className="absolute inset-x-[20px] bottom-[14px] flex justify-center gap-[10px]">
            <button type="button" onClick={() => setSegundos(0)} className="h-[44px] rounded-full bg-[#10172E]/90 px-[18px] text-[13.5px] font-semibold">
              Repetir
            </button>
            <button type="button" onClick={() => router.push("/grabar")} className="h-[44px] rounded-full bg-[#4CD9A0] px-[18px] text-[13.5px] font-bold text-[#0B1A44]">
              Guardar · +30 XP
            </button>
          </div>
        ) : (
          <p className="absolute inset-x-0 bottom-[22px] text-center text-[13px] text-[#A9BCE0]">
            Al terminar pasa a Grabado · +30 XP
          </p>
        )}

        {aviso && (
          <div role="status" className="absolute inset-x-0 top-[24px] mx-auto w-fit max-w-[90%] rounded-full border border-[#3B5A9A]/60 bg-[#0B1A44] px-4 py-2 text-[12.5px] text-[#C9D6F0] shadow-lg">
            {aviso}
          </div>
        )}
      </div>
    </div>
  );
}
