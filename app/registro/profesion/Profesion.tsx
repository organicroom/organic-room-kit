"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import IconoProfesion from "@/components/IconoProfesion";
import PasosRegistro from "@/components/PasosRegistro";
import { escribirLocal, leerLocal } from "@/lib/guardadoLocal";
import { profesionInicial, profesiones } from "@/lib/mock/registro";

export const CLAVE_PROFESION = "or-registro-profesion";

export default function Profesion() {
  const [elegida, setElegida] = useState(profesionInicial);

  // Recuperar la elección guardada en este navegador
  useEffect(() => {
    const g = leerLocal<string>(CLAVE_PROFESION);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga única desde el navegador
    if (g && profesiones.some((p) => p.id === g)) setElegida(g);
  }, []);

  function elegir(id: string) {
    setElegida(id);
    escribirLocal(CLAVE_PROFESION, id);
  }

  return (
    <>
      <PasosRegistro paso={2} />

      <h1 className="mt-[16px] text-[26px] font-bold leading-tight">¿Cuál es tu profesión?</h1>
      <p className="mt-[6px] text-[14px] leading-snug text-[#C9D6F0]">Con esto adaptamos tu consulta, tus ideas y tu coach</p>

      <div role="radiogroup" aria-label="Profesión" className="mt-[18px] grid grid-cols-3 gap-[8px]">
        {profesiones.map((p) => {
          const activa = p.id === elegida;
          return (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={activa}
              onClick={() => elegir(p.id)}
              className={`relative flex h-[124px] flex-col items-center rounded-[22px] border px-[4px] pt-[18px] transition ${
                activa ? "border-[#3DB5E6] bg-[#123366]/95" : "border-[#2A3F7A]/80 bg-[#0F1A4A]/95"
              }`}
            >
              {activa && (
                <span className="absolute right-[10px] top-[10px] flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#3DB5E6]">
                  <Check size={13} strokeWidth={3.4} className="text-[#0B1A44]" />
                </span>
              )}
              <span
                className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full ${
                  activa ? "bg-[#3DB5E6] text-[#0B1A44]" : "bg-[#16285E] text-[#3DB5E6]"
                }`}
              >
                <IconoProfesion icono={p.icono} size={24} strokeWidth={1.9} />
              </span>
              <span className="flex flex-1 items-center text-[13.5px] font-bold leading-[1.2]">{p.nombre}</span>
            </button>
          );
        })}
      </div>

      <div className="fixed inset-x-0 bottom-[32px] z-40 mx-auto max-w-[430px] px-[16px]">
        <Link
          href="/registro/personaliza"
          className="flex h-[52px] w-full items-center justify-center rounded-[22px] bg-[#3DB5E6] text-[17px] font-bold text-[#0B1A44] shadow-[0_0_20px_rgba(61,181,230,0.3)] active:scale-[0.99]"
        >
          Continuar
        </Link>
      </div>
    </>
  );
}
