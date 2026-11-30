"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Check, Mic, Play, Plus, Sparkles, Undo2, X } from "lucide-react";
import Moneda from "@/components/Moneda";
import { buscarContenido, contenidos } from "@/lib/mock/contenidos";
import { leccionAbierta } from "@/lib/mock/aprender";
import { atajos, historialInicial, ordenesDeVoz, responder, type Mensaje } from "@/lib/mock/jarvis";
import { Aviso, useAviso } from "@/lib/useAviso";
import Onda from "./Onda";

type Props = {
  abierto: boolean;
  contextoManual?: string;
  onCerrar: () => void;
};

/** Qué guion o lección se está viendo, para el chip «Sobre: …». */
function contextoDePantalla(ruta: string): string | null {
  const guion = /^\/guiones\/([^/]+)$/.exec(ruta);
  if (guion) return buscarContenido(guion[1])?.titulo ?? null;
  if (ruta === "/guiones") return contenidos[0]?.titulo ?? null;
  if (ruta === "/aprender/leccion") return leccionAbierta.titulo;
  return null;
}

const HOLD_MINIMO_MS = 700;
const SEGUNDOS_DEMO_MINIMO = 3;

function formatoDuracion(seg: number) {
  return `0:${String(Math.max(0, seg)).padStart(2, "0")}`;
}

export default function JarvisSheet({ abierto, contextoManual, onCerrar }: Props) {
  const pathname = usePathname();
  const contexto = contextoManual ?? contextoDePantalla(pathname);

  const siguienteId = useRef(historialInicial.length);
  const nuevoId = () => ++siguienteId.current;

  const [mensajes, setMensajes] = useState<Mensaje[]>(() =>
    historialInicial.map((m, i) => ({ ...m, id: i + 1 }) as Mensaje),
  );
  const [texto, setTexto] = useState("");
  const [escuchando, setEscuchando] = useState(false);
  const { texto: aviso, mostrar } = useAviso();

  const dialogoRef = useRef<HTMLDivElement>(null);
  const listaRef = useRef<HTMLDivElement>(null);
  const inicioEscucha = useRef(0);
  const ordenVoz = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach((id) => window.clearTimeout(id));
  }, []);

  const despues = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  // Al abrir: llevar el foco a la hoja, bloquear el scroll de atrás y devolver el foco al cerrar
  useEffect(() => {
    if (!abierto) return;
    const previo = document.activeElement as HTMLElement | null;
    const scrollPrevio = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogoRef.current?.focus();
    return () => {
      document.body.style.overflow = scrollPrevio;
      previo?.focus?.();
    };
  }, [abierto]);

  // Al cerrar, se corta cualquier escucha en curso
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reiniciar la escucha al cerrar la hoja
    if (!abierto) setEscuchando(false);
  }, [abierto]);

  // Bajar al último mensaje
  useEffect(() => {
    const el = listaRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [mensajes, abierto]);

  const agregar = useCallback((...nuevos: Mensaje[]) => setMensajes((prev) => [...prev, ...nuevos]), []);

  function enviarTexto(contenido: string) {
    const limpio = contenido.trim();
    if (!limpio) return;
    agregar({ id: nuevoId(), tipo: "texto", texto: limpio });
    const r = responder(limpio, contexto);
    despues(550, () => agregar({ id: nuevoId(), tipo: "coach", texto: r.texto, opciones: r.opciones }));
  }

  function alEnviar(e: React.FormEvent) {
    e.preventDefault();
    enviarTexto(texto);
    setTexto("");
  }

  // --- Voz (simulada): se mantiene presionado el micrófono ---
  function empezarEscucha(marca: number) {
    if (escuchando) return;
    inicioEscucha.current = marca;
    setEscuchando(true);
  }

  function terminarEscucha(marca: number, cancelar = false) {
    if (!escuchando) return;
    setEscuchando(false);
    if (cancelar) return;
    const ms = marca - inicioEscucha.current;
    if (ms < HOLD_MINIMO_MS) {
      mostrar("Mantén presionado el micrófono mientras hablas");
      return;
    }
    const segundos = Math.max(SEGUNDOS_DEMO_MINIMO, Math.round(ms / 1000));
    const orden = ordenesDeVoz[ordenVoz.current % ordenesDeVoz.length];
    ordenVoz.current += 1;
    agregar({ id: nuevoId(), tipo: "audio", duracion: formatoDuracion(segundos), pie: orden.transcripcion });
    despues(700, () => agregar({ id: nuevoId(), tipo: "accion", accion: orden.accion, deshecha: false }));
  }

  function alternarDeshacer(id: number) {
    setMensajes((prev) =>
      prev.map((m) => (m.id === id && m.tipo === "accion" ? { ...m, deshecha: !m.deshecha } : m)),
    );
  }

  // --- Teclado: Escape cierra y Tab no se sale de la hoja ---
  function alTeclear(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") {
      onCerrar();
      return;
    }
    if (e.key !== "Tab") return;
    const foco = dialogoRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (!foco || foco.length === 0) return;
    const primero = foco[0];
    const ultimo = foco[foco.length - 1];
    if (e.shiftKey && document.activeElement === primero) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primero.focus();
    }
  }

  if (!abierto) return null;

  const hayTexto = texto.trim().length > 0;

  return (
    <>
      {/* Fondo oscuro (deja libre el menú inferior) */}
      <div
        aria-hidden
        onClick={onCerrar}
        className="fixed inset-x-0 bottom-[81px] top-0 z-[44] bg-[#050C24]/70 backdrop-blur-[2px]"
      />

      <div
        ref={dialogoRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="jarvis-titulo"
        tabIndex={-1}
        onKeyDown={alTeclear}
        className="fixed inset-x-0 bottom-[81px] top-[14dvh] z-[45] mx-auto flex max-w-[430px] flex-col rounded-t-[32px] border border-b-0 border-[#2A3F7A]/80 bg-[#0A1443] shadow-[0_-12px_40px_rgba(0,0,0,0.45)] outline-none"
      >
        {/* Asa */}
        <span aria-hidden className="mx-auto mt-[10px] h-[5px] w-[56px] rounded-full bg-[#3A4670]" />

        {/* Encabezado */}
        <header className="flex items-center gap-[12px] px-[18px] pt-[14px]">
          <span
            className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full"
            style={{ background: "linear-gradient(140deg, #3DB5E6 0%, #6E8BFF 55%, #9A7BFF 100%)" }}
          >
            <Sparkles size={22} strokeWidth={2} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="jarvis-titulo" className="text-[20px] font-bold leading-tight">
              Coach IA
            </h2>
            <p className="text-[13.5px] leading-tight text-[#C9D6F0]" aria-live="polite">
              {escuchando ? "Pídele lo que quieras con tu voz" : "Responde por texto o por audio"}
            </p>
          </div>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar a Jarvis"
            className="flex h-[44px] w-[44px] shrink-0 items-center justify-center"
          >
            <X size={24} strokeWidth={2.2} />
          </button>
        </header>

        {/* Conversación */}
        <div ref={listaRef} className="mt-[10px] flex-1 overflow-y-auto px-[18px] pb-[8px] [scrollbar-color:#2A3F7A_transparent] [scrollbar-width:thin]" role="log" aria-label="Conversación con Jarvis">
          {contexto && (
            <p className="inline-flex max-w-full items-center truncate rounded-full bg-[#16306A]/70 px-[16px] py-[7px] text-[13.5px] font-bold text-[#3DB5E6]">
              <span className="truncate">Sobre: {contexto}</span>
            </p>
          )}

          <ul className="mt-[14px] flex flex-col gap-[14px]">
            {mensajes.map((m) => (
              <li key={m.id}>
                {m.tipo === "audio" && (
                  <div className="flex flex-col items-end">
                    <div className="flex w-[78%] items-center gap-[12px] rounded-[22px] bg-[#3DB5E6] py-[10px] pl-[12px] pr-[14px]">
                      <button
                        type="button"
                        aria-label="Reproducir audio"
                        onClick={() => mostrar("Los audios se guardan cuando conectemos la base de datos")}
                        className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#0B1A44]"
                      >
                        <Play size={16} className="ml-[2px] fill-[#3DB5E6] text-[#3DB5E6]" />
                      </button>
                      <Onda modo="audio" color="#0B1A44" className="min-w-0 flex-1" />
                      <span className="self-end text-[12px] font-bold text-[#0B1A44]">{m.duracion}</span>
                    </div>
                    <p className="mt-[4px] max-w-[85%] text-right text-[13px] leading-snug text-[#C9D6F0]">{m.pie}</p>
                  </div>
                )}

                {m.tipo === "texto" && (
                  <div className="flex justify-end">
                    <p className="max-w-[80%] rounded-[20px] rounded-br-[6px] bg-[#3DB5E6] px-[14px] py-[9px] text-[14px] font-semibold text-[#0B1A44]">
                      {m.texto}
                    </p>
                  </div>
                )}

                {m.tipo === "coach" && (
                  <div className="w-[82%] rounded-[24px] border border-[#2A3F7A]/90 bg-[#0E1B4D] p-[14px]">
                    <p className="text-[14.5px] leading-snug">{m.texto}</p>
                    {m.opciones && (
                      <ul className="mt-[12px] flex flex-col gap-[7px]">
                        {m.opciones.map((o) => (
                          <li key={o} className="rounded-[12px] bg-[#16285E] px-[12px] py-[10px] text-[13.5px] leading-snug">
                            {o}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {m.tipo === "accion" && (
                  <TarjetaAccion mensaje={m} onDeshacer={() => alternarDeshacer(m.id)} onAbrir={onCerrar} />
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Atajos */}
        {!escuchando && (
          <div className="flex gap-[8px] overflow-x-auto px-[18px] pt-[6px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {atajos.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => enviarTexto(a)}
                className="-my-[6px] flex min-h-[44px] shrink-0 items-center"
              >
                <span className="flex h-[34px] items-center rounded-full border-[1.5px] border-[#3DB5E6]/70 px-[16px] text-[13.5px] text-[#3DB5E6]">
                  {a}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Escribir o hablar */}
        <form onSubmit={alEnviar} className="mt-[8px] flex items-center gap-[10px] px-[14px]">
          {escuchando ? (
            <div
              role="status"
              className="flex h-[54px] min-w-0 flex-1 items-center gap-[14px] rounded-full border border-[#FF5A6E]/60 bg-[#3A1634] px-[18px]"
            >
              <span className="h-[12px] w-[12px] shrink-0 animate-pulse rounded-full bg-[#FF5A6E]" />
              <span className="shrink-0 text-[16px] font-bold text-[#FF8FA0]">Escuchando…</span>
              <Onda modo="escucha" color="#FF8FA0" className="min-w-0 flex-1 overflow-hidden" />
            </div>
          ) : (
            <>
              <label htmlFor="jarvis-texto" className="sr-only">
                Escribe tu mensaje
              </label>
              <input
                id="jarvis-texto"
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Escribe o mantén para hablar…"
                autoComplete="off"
                className="h-[54px] min-w-0 flex-1 rounded-full border border-[#2A3F7A]/90 bg-[#0B1A44] px-[22px] text-[14.5px] text-white outline-none placeholder:text-[#8FA3C8] focus:ring-2 focus:ring-[#3DB5E6]"
              />
            </>
          )}

          {hayTexto && !escuchando ? (
            <button
              type="submit"
              aria-label="Enviar mensaje"
              className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#3DB5E6] text-[#0B1A44] shadow-[0_0_20px_rgba(61,181,230,0.45)]"
            >
              <ArrowUp size={24} strokeWidth={2.6} />
            </button>
          ) : (
            <button
              type="button"
              aria-label={escuchando ? "Soltar para enviar el audio" : "Mantén presionado para hablar"}
              aria-pressed={escuchando}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                empezarEscucha(e.timeStamp);
              }}
              onPointerUp={(e) => terminarEscucha(e.timeStamp)}
              onPointerCancel={(e) => terminarEscucha(e.timeStamp, true)}
              onContextMenu={(e) => e.preventDefault()}
              onKeyDown={(e) => {
                if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                  e.preventDefault();
                  if (escuchando) terminarEscucha(e.timeStamp);
                  else empezarEscucha(e.timeStamp);
                }
              }}
              className={`flex h-[54px] w-[54px] shrink-0 touch-none select-none items-center justify-center rounded-full text-[#0B1A44] transition ${
                escuchando
                  ? "scale-105 bg-[#FF5A6E] text-white shadow-[0_0_24px_rgba(255,90,110,0.6)]"
                  : "bg-[#3DB5E6] shadow-[0_0_20px_rgba(61,181,230,0.45)]"
              }`}
            >
              <Mic size={24} strokeWidth={2.2} />
            </button>
          )}
        </form>

        <p className="px-[18px] pb-[14px] pt-[12px] text-center text-[12.5px] text-[#C9D6F0]">
          El coach conoce tu nicho, tus guiones y tu meta semanal
        </p>
      </div>

      <Aviso texto={aviso} />
    </>
  );
}

function TarjetaAccion({
  mensaje,
  onDeshacer,
  onAbrir,
}: {
  mensaje: Extract<Mensaje, { tipo: "accion" }>;
  onDeshacer: () => void;
  onAbrir: () => void;
}) {
  const { accion, deshecha } = mensaje;
  const grabado = accion.variante === "grabado";

  return (
    <div className={deshecha ? "opacity-60" : ""}>
      <div
        className={`w-[82%] rounded-[24px] border-[1.5px] p-[14px] ${
          grabado ? "border-[#4CD9A0]/80 bg-[#0C1B4C]" : "border-[#3DB5E6]/80 bg-[#0C1B4C]"
        }`}
      >
        <div className="flex items-center gap-[12px]">
          <span
            className={`flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full text-[#0B1A44] ${
              grabado ? "bg-[#4CD9A0]" : "bg-[#3DB5E6]"
            }`}
          >
            {grabado ? <Check size={17} strokeWidth={3.2} /> : <Plus size={18} strokeWidth={3} />}
          </span>
          <p className="text-[15.5px] font-bold leading-tight">{deshecha ? "Cambio deshecho" : accion.titulo}</p>
        </div>

        <div className="mt-[12px] rounded-[14px] border border-[#3A4468]/80 bg-[#1B2036] px-[14px] py-[10px]">
          {accion.variante === "grabado" ? (
            <div className="flex items-center justify-between gap-[8px]">
              <p className="min-w-0 text-[13.5px] font-bold leading-tight">{accion.item}</p>
              <span className="shrink-0 rounded-full bg-[#5A4A25] px-[12px] py-[5px] text-[12.5px] font-bold text-[#FFC857]">
                {deshecha ? "Guion" : "Grabado"}
              </span>
            </div>
          ) : (
            <>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#A9B4C8]">{accion.etiqueta}</p>
              <p className="mt-[2px] text-[14px] font-bold leading-tight">{accion.item}</p>
            </>
          )}
        </div>
      </div>

      <div className="mt-[8px] flex items-center gap-[10px]">
        <button
          type="button"
          onClick={onDeshacer}
          className="flex h-[44px] items-center gap-[8px] rounded-full border-[1.5px] border-[#4A5A8A] px-[18px] text-[14px] font-bold text-[#E6EEFF]"
        >
          <Undo2 size={18} strokeWidth={2.2} />
          {deshecha ? "Rehacer" : "Deshacer"}
        </button>
        {grabado && !deshecha && (
          <p className="flex items-center gap-[14px] pl-[8px] text-[14px] font-bold">
            <span className="flex items-center gap-[6px] text-[#FFC857]">
              <Moneda size={17} />+{accion.monedas}
            </span>
            <span className="text-[#3DB5E6]">+{accion.xp} XP</span>
          </p>
        )}
        {!grabado && !deshecha && (
          <Link
            href="/guiones"
            onClick={onAbrir}
            className="flex h-[44px] items-center rounded-full bg-[#143266] px-[24px] text-[14px] font-bold text-[#3DB5E6]"
          >
            Abrir
          </Link>
        )}
      </div>
    </div>
  );
}
