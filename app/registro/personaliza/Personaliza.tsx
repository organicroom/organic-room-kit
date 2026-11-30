"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { Upload } from "lucide-react";
import IconoProfesion from "@/components/IconoProfesion";
import Isla from "@/components/Isla";
import PasosRegistro from "@/components/PasosRegistro";
import { escribirLocal, leerLocal } from "@/lib/guardadoLocal";
import { colores, logosLetrero, personalizacionInicial, type IdColor, type IdIcono } from "@/lib/mock/registro";
import { Aviso, useAviso } from "@/lib/useAviso";

const CLAVE = "or-registro-personaliza";

type Datos = { instagram: string; color: IdColor; logo: IdIcono };

/** Deja el usuario como @usuario: sin espacios, solo letras, números, punto y guion bajo. */
function normalizarUsuario(valor: string) {
  const limpio = valor.replace(/^@+/, "").toLowerCase().replace(/[^a-z0-9._]/g, "").slice(0, 30);
  return `@${limpio}`;
}

function InstagramIcono() {
  return (
    <span
      aria-hidden
      className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[8px]"
      style={{ background: "linear-gradient(45deg, #FEDA75 0%, #FA7E1E 28%, #D62976 55%, #962FBF 78%, #4F5BD5 100%)" }}
    >
      <span className="relative flex h-[16px] w-[16px] items-center justify-center rounded-[5px] border-[1.8px] border-white">
        <span className="h-[6px] w-[6px] rounded-full border-[1.6px] border-white" />
        <span className="absolute right-[1.5px] top-[1.5px] h-[2px] w-[2px] rounded-full bg-white" />
      </span>
    </span>
  );
}

export default function Personaliza() {
  const idUsuario = useId();
  const [datos, setDatos] = useState<Datos>(personalizacionInicial);
  const { texto, mostrar } = useAviso();

  // Recuperar lo guardado en este navegador
  useEffect(() => {
    const g = leerLocal<Datos>(CLAVE);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga única desde el navegador
    if (g) setDatos(g);
  }, []);

  function cambiar(cambio: Partial<Datos>) {
    setDatos((prev) => {
      const nuevo = { ...prev, ...cambio };
      escribirLocal(CLAVE, nuevo);
      return nuevo;
    });
  }

  const hex = colores.find((c) => c.id === datos.color)?.hex ?? colores[0].hex;
  const usuario = datos.instagram.length > 1 ? datos.instagram : "@tu.usuario";

  return (
    <>
      <PasosRegistro paso={3} />

      <h1 className="mt-[16px] text-[26px] font-bold leading-tight">Personaliza tu consulta</h1>
      <p className="mt-[6px] text-[14px] leading-snug text-[#C9D6F0]">Así se verá tu isla. Puedes cambiarla cuando quieras</p>

      {/* Vista previa */}
      <div
        className="relative mt-[16px] h-[288px] overflow-hidden rounded-[28px] border bg-[#0B1A44]/95"
        style={{ borderColor: `${hex}B3` }}
      >
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[110px]"
          style={{ background: `radial-gradient(ellipse at 50% 100%, ${hex}55 0%, transparent 70%)` }}
        />
        <div aria-hidden className="absolute inset-x-[10%] top-[10%] h-[70%]" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(37,120,255,0.5) 0%, transparent 68%)" }} />
        <Isla nivel={1} className="absolute left-1/2 top-[20px] w-[290px] -translate-x-1/2" />

        {/* Letrero con tu usuario */}
        <div
          className="absolute left-[53%] top-[93px] flex h-[43px] items-center gap-[6px] rounded-[10px] border-[2.5px] bg-[#F7F1E3] py-[3px] pl-[4px] pr-[7px] shadow-lg"
          style={{ borderColor: hex }}
        >
          <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full text-[#0B1A44]" style={{ background: hex }}>
            <IconoProfesion icono={datos.logo} size={16} strokeWidth={2.1} />
          </span>
          <span className="max-w-[92px] truncate text-[11px] font-bold text-[#0B1A44]">{usuario}</span>
        </div>

        <span className="absolute bottom-[14px] left-[14px] flex h-[26px] items-center rounded-full bg-[#071233]/85 px-[16px] text-[12px] font-bold">
          Vista previa
        </span>
      </div>

      {/* Instagram */}
      <div className="mt-[20px] flex items-baseline justify-between">
        <label htmlFor={idUsuario} className="text-[14px] font-bold text-[#E6EEFF]">
          Tu usuario de Instagram
        </label>
        <span className="text-[12px] text-[#A9BCE0]">Va en tu letrero</span>
      </div>
      <div className="mt-[8px] flex h-[48px] items-center gap-[14px] rounded-[18px] border border-[#3B5A9A]/70 bg-[#0B1A44]/95 px-[14px] focus-within:ring-2 focus-within:ring-[#3DB5E6]">
        <InstagramIcono />
        <input
          id={idUsuario}
          type="text"
          inputMode="text"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          value={datos.instagram}
          onChange={(e) => cambiar({ instagram: normalizarUsuario(e.target.value) })}
          className="min-w-0 flex-1 bg-transparent text-[15.5px] text-white outline-none"
        />
      </div>

      {/* Color */}
      <h2 className="mt-[18px] text-[14px] font-bold text-[#E6EEFF]">Color de tu consulta</h2>
      <div role="radiogroup" aria-label="Color de tu consulta" className="mt-[8px] grid grid-cols-6">
        {colores.map((c) => {
          const activo = c.id === datos.color;
          return (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={activo}
              onClick={() => cambiar({ color: c.id })}
              className="flex min-h-[64px] flex-col items-center gap-[4px]"
            >
              <span
                className={`flex h-[48px] w-[48px] items-center justify-center rounded-full ${
                  activo ? "border-[3px] border-white" : "border-[3px] border-transparent"
                }`}
              >
                <span className={`rounded-full ${activo ? "h-[34px] w-[34px]" : "h-[32px] w-[32px]"}`} style={{ background: c.hex }} />
              </span>
              <span className={`text-[12px] leading-none ${activo ? "text-white" : "text-[#A9BCE0]"}`}>{c.nombre}</span>
            </button>
          );
        })}
      </div>

      {/* Logo */}
      <h2 className="mt-[14px] text-[14px] font-bold text-[#E6EEFF]">Logo del letrero</h2>
      <div role="radiogroup" aria-label="Logo del letrero" className="mt-[8px] flex gap-[8px]">
        {logosLetrero.map((l) => {
          const activo = l === datos.logo;
          return (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={activo}
              aria-label={`Logo ${l}`}
              onClick={() => cambiar({ logo: l })}
              className={`flex h-[55px] w-[55px] shrink-0 items-center justify-center rounded-[16px] border transition ${
                activo ? "border-transparent text-[#0B1A44]" : "border-[#2A3F7A]/80 bg-[#0F1A4A]/95 text-white"
              }`}
              style={activo ? { background: hex } : undefined}
            >
              <IconoProfesion icono={l} size={26} strokeWidth={1.9} />
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => mostrar("Subir tu logo se activa cuando conectemos los archivos")}
          className="flex h-[55px] min-w-0 flex-1 items-center justify-center gap-[10px] rounded-[16px] border-[1.5px] border-dashed border-[#3B5A9A]/90 bg-[#0B1A44]/80 text-[13.5px] font-bold"
        >
          <Upload size={20} strokeWidth={2} className="shrink-0 text-[#C9D6F0]" />
          Mi logo
        </button>
      </div>

      <div className="mt-[22px]">
        <Link
          href="/"
          className="flex h-[52px] w-full items-center justify-center rounded-[22px] bg-[#3DB5E6] text-[17px] font-bold text-[#0B1A44] shadow-[0_0_20px_rgba(61,181,230,0.3)] active:scale-[0.99]"
        >
          Continuar
        </Link>
      </div>

      <Aviso texto={texto} />
    </>
  );
}
