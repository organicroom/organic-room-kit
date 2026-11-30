"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, CircleDot, Pencil, Scissors } from "lucide-react";
import GoogleG from "@/components/GoogleG";
import SelectorCampo from "@/components/SelectorCampo";
import Switch from "@/components/Switch";
import { escribirLocal, leerLocal } from "@/lib/guardadoLocal";
import {
  DIAS_SEMANA,
  DURACIONES,
  HORAS,
  configSemana,
  googleCalendar,
  recordatoriosIniciales,
  type DiaSemana,
  type Momento,
} from "@/lib/mock/semana";

type Config = {
  guionar: Momento;
  grabar: Momento;
  editar: Momento;
  recordatorios: { diaAnterior: boolean; treintaMinutos: boolean };
};

const CLAVE = "or-config-semana";

const inicial: Config = { ...configSemana, recordatorios: recordatoriosIniciales };

const momentos = [
  {
    clave: "guionar",
    titulo: "Guionar",
    detalle: "Deja 3 guiones listos",
    borde: "border-[#B58CFF]/55",
    fondo: "bg-[#0B1A44]/95",
    circulo: "bg-[#2A2A66]",
    icono: <Pencil size={19} strokeWidth={2.2} className="text-[#B58CFF]" />,
  },
  {
    clave: "grabar",
    titulo: "Grabar",
    detalle: "Graba 3 con guion y 3 yapping",
    borde: "border-[#FF5A6E]/55",
    fondo: "bg-[#1D1534]/95",
    circulo: "bg-[#3A1D3F]",
    icono: <CircleDot size={21} strokeWidth={2.4} className="text-[#FF5A6E]" />,
  },
  {
    clave: "editar",
    titulo: "Editar y programar",
    detalle: "Edita y programa los 6 videos",
    borde: "border-[#4CD9A0]/50",
    fondo: "bg-[#0B1A44]/95",
    circulo: "bg-[#14403F]",
    icono: <Scissors size={19} strokeWidth={2.2} className="text-[#4CD9A0]" />,
  },
] as const;

export default function ConfigurarSemana() {
  const router = useRouter();
  const [config, setConfig] = useState<Config>(inicial);
  const cargado = useRef(false);

  // Recuperar la configuración guardada en este navegador
  useEffect(() => {
    const g = leerLocal<Config>(CLAVE);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga única desde el navegador
    if (g) setConfig(g);
    cargado.current = true;
  }, []);

  function cambiarMomento(clave: "guionar" | "grabar" | "editar", cambio: Partial<Momento>) {
    setConfig((c) => ({ ...c, [clave]: { ...c[clave], ...cambio } }));
  }

  function agendar() {
    escribirLocal(CLAVE, config);
    router.push("/mi-semana");
  }

  return (
    <>
      <Link href="/mi-semana" aria-label="Volver a Mi semana" className="-ml-[12px] flex h-[44px] w-[44px] items-center justify-center">
        <ChevronLeft size={26} strokeWidth={2.2} />
      </Link>

      <h1 className="mt-[8px] text-[26px] font-bold leading-tight">Configura tu semana</h1>
      <p className="mt-[8px] max-w-[300px] text-[13.5px] leading-snug text-[#A9BCE0]">
        Elige tres momentos fijos. La app los agenda y te avisa antes de cada uno.
      </p>

      {/* Google Calendar */}
      <div className="mt-[18px] flex items-center gap-[12px] rounded-[16px] border border-[#3B5A9A]/55 bg-[#0B1A44]/95 px-[14px] py-[12px]">
        <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-white">
          <GoogleG />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-bold leading-tight">Google Calendar</p>
          <p className="truncate text-[12.5px] text-[#A9BCE0]">{googleCalendar.correo}</p>
        </div>
        {googleCalendar.conectado && (
          <span className="shrink-0 rounded-full bg-[#4CD9A0]/20 px-[12px] py-[6px] text-[12px] font-bold text-[#4CD9A0]">
            Conectado
          </span>
        )}
      </div>

      {/* Tres momentos */}
      <div className="mt-[14px] flex flex-col gap-[12px]">
        {momentos.map((m) => {
          const valor = config[m.clave];
          return (
            <section key={m.clave} className={`rounded-[18px] border px-[14px] pb-[14px] pt-[14px] ${m.borde} ${m.fondo}`}>
              <div className="flex items-center gap-[12px]">
                <span className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full ${m.circulo}`}>
                  {m.icono}
                </span>
                <div className="min-w-0">
                  <h2 className="text-[17px] font-bold leading-tight">{m.titulo}</h2>
                  <p className="text-[12.5px] leading-tight text-[#A9BCE0]">{m.detalle}</p>
                </div>
              </div>
              <div className="mt-[10px] grid grid-cols-[1.35fr_1fr_0.95fr] gap-[8px]">
                <SelectorCampo
                  grupo={m.titulo}
                  etiqueta="Día"
                  valor={valor.dia}
                  opciones={DIAS_SEMANA}
                  onChange={(v) => cambiarMomento(m.clave, { dia: v as DiaSemana })}
                />
                <SelectorCampo
                  grupo={m.titulo}
                  etiqueta="Hora"
                  valor={valor.hora}
                  opciones={HORAS}
                  onChange={(v) => cambiarMomento(m.clave, { hora: v })}
                />
                <SelectorCampo
                  grupo={m.titulo}
                  etiqueta="Duración"
                  valor={valor.duracion}
                  opciones={DURACIONES}
                  onChange={(v) => cambiarMomento(m.clave, { duracion: v })}
                />
              </div>
            </section>
          );
        })}
      </div>

      {/* Recordatorios */}
      <h2 className="mt-[18px] text-[16px] font-bold">Recordatorios</h2>
      <div className="mt-[8px] flex gap-[8px]">
        <Switch
          etiqueta="El día anterior"
          activo={config.recordatorios.diaAnterior}
          onChange={(v) => setConfig((c) => ({ ...c, recordatorios: { ...c.recordatorios, diaAnterior: v } }))}
        />
        <Switch
          etiqueta="30 minutos antes"
          activo={config.recordatorios.treintaMinutos}
          onChange={(v) => setConfig((c) => ({ ...c, recordatorios: { ...c.recordatorios, treintaMinutos: v } }))}
        />
      </div>

      <button
        type="button"
        onClick={agendar}
        className="mt-[22px] flex h-[52px] w-full items-center justify-center rounded-[18px] bg-[#3DB5E6] text-[17px] font-bold text-[#0B1A44] shadow-[0_0_20px_rgba(61,181,230,0.35)] active:scale-[0.99]"
      >
        Agendar mi semana
      </button>
    </>
  );
}
