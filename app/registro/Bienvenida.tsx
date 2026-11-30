"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { Mail } from "lucide-react";
import GoogleG from "@/components/GoogleG";
import Isla from "@/components/Isla";
import { Aviso, useAviso } from "@/lib/useAviso";

const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Bienvenida() {
  const router = useRouter();
  const idCorreo = useId();
  const [correo, setCorreo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { texto, mostrar } = useAviso();

  function enviarCodigo(e: React.FormEvent) {
    e.preventDefault();
    if (!CORREO_VALIDO.test(correo.trim())) {
      setError("Escribe un correo válido, por ejemplo tucorreo@gmail.com");
      return;
    }
    setError(null);
    // Todavía no hay inicio de sesión real: se avanza al siguiente paso para ver la pantalla.
    router.push("/registro/profesion");
  }

  return (
    <>
      {/* Logo */}
      <p className="text-center text-[24px] leading-none tracking-[0.34em]">
        <span className="font-light">ORGANIC</span> <span className="font-bold text-[#3DB5E6]">ROOM</span>
      </p>

      {/* Isla */}
      <div className="relative mt-[24px] flex h-[300px] items-center justify-center">
        <div
          aria-hidden
          className="absolute inset-x-[2%] top-[4%] h-[92%]"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(37,120,255,0.55) 0%, rgba(37,120,255,0) 66%)" }}
        />
        <Isla nivel={1} className="relative w-[330px]" />
      </div>

      {/* Mensaje */}
      <h1 className="mt-[12px] text-center text-[26px] font-bold leading-[1.2]">
        Haz contenido que
        <br />
        <span className="text-[#3DB5E6]">te llena la agenda</span>
      </h1>
      <p className="mt-[8px] text-center text-[13.5px] text-[#C9D6F0]">Tu consulta crece con cada video que publicas</p>

      {/* Acceso */}
      <button
        type="button"
        onClick={() => router.push("/registro/profesion")}
        className="mt-[24px] flex h-[52px] w-full items-center justify-center gap-[22px] rounded-[22px] bg-white text-[15.5px] font-bold text-[#16161D] active:scale-[0.99]"
      >
        <GoogleG size={24} />
        Continuar con Google
      </button>

      <p className="mt-[14px] text-center text-[13px] text-[#C9D6F0]">o con tu correo</p>

      <form onSubmit={enviarCodigo} noValidate className="mt-[10px]">
        <label htmlFor={idCorreo} className="sr-only">
          Tu correo
        </label>
        <div
          className={`flex h-[52px] items-center gap-[14px] rounded-[22px] border bg-[#0B1A44]/95 px-[18px] focus-within:ring-2 focus-within:ring-[#3DB5E6] ${
            error ? "border-[#FF5A6E]" : "border-[#3B5A9A]/70"
          }`}
        >
          <Mail size={22} strokeWidth={1.8} className="shrink-0 text-[#A9C4F0]" />
          <input
            id={idCorreo}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="tucorreo@gmail.com"
            value={correo}
            onChange={(e) => {
              setCorreo(e.target.value);
              if (error) setError(null);
            }}
            aria-invalid={!!error}
            aria-describedby={error ? `${idCorreo}-error` : undefined}
            className="min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-[#7F93BE]"
          />
        </div>
        {error && (
          <p id={`${idCorreo}-error`} role="alert" className="mt-[6px] px-[6px] text-[12.5px] text-[#FF8FA0]">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="mt-[12px] flex h-[52px] w-full items-center justify-center rounded-[22px] bg-[#3DB5E6] text-[16px] font-bold text-[#0B1A44] shadow-[0_0_20px_rgba(61,181,230,0.3)] active:scale-[0.99]"
        >
          Enviarme un código
        </button>
      </form>

      <p className="mt-[14px] text-center text-[12.5px] text-[#C9D6F0]">Te mandamos un código de 6 dígitos. Sin contraseñas.</p>

      <button
        type="button"
        onClick={() => mostrar("Iniciar sesión se activa cuando conectemos Supabase")}
        className="mx-auto mt-[10px] flex min-h-[44px] items-center px-[12px] text-[13.5px] font-bold text-[#3DB5E6]"
      >
        ¿Ya tienes cuenta? Inicia sesión
      </button>

      <Aviso texto={texto} />
    </>
  );
}
