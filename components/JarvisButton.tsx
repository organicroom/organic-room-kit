"use client";

import { usePathname } from "next/navigation";
import { Mic, Sparkles } from "lucide-react";
import { useJarvis } from "@/components/jarvis/JarvisProvider";

// Pantallas donde el diseño no muestra el botón (tienen su propio lugar para hablar con Jarvis)
const OCULTO_EN = [/^\/guiones\/[^/]+$/, /^\/mi-semana\/configurar$/, /^\/grabar\/camara$/, /^\/grabar\/matriz$/, /^\/avances$/, /^\/logros$/, /^\/premios$/, /^\/aprender\/leccion$/, /^\/registro/, /^\/comunidad$/];

/** Botón flotante de Jarvis (coach de IA). Va en todas las pantallas; al tocarlo abre el chat. */
export default function JarvisButton() {
  const pathname = usePathname();
  const { abierto, abrir } = useJarvis();
  if (abierto || OCULTO_EN.some((r) => r.test(pathname))) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[115px] z-40 mx-auto flex max-w-[430px] justify-end px-[15px]">
      <button
        type="button"
        aria-label="Hablar con Jarvis"
        onClick={() => abrir()}
        className="pointer-events-auto relative flex h-[50px] w-[50px] items-center justify-center rounded-full shadow-[0_0_22px_rgba(110,139,255,0.55)] active:scale-95"
        style={{ background: "linear-gradient(140deg, #3DB5E6 0%, #6E8BFF 55%, #9A7BFF 100%)" }}
      >
        <Sparkles size={22} strokeWidth={2} className="text-white" />
        <span className="absolute -right-0.5 -top-0.5 flex h-[17px] w-[17px] items-center justify-center rounded-full border-[1.5px] border-[#0B1A44] bg-white">
          <Mic size={10} strokeWidth={2.5} className="text-[#0B1A44]" />
        </span>
      </button>
    </div>
  );
}
