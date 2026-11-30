"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, FileText, GraduationCap, House } from "lucide-react";

// Pantallas que cuelgan del Inicio (se llega desde los botones de la isla)
const DEL_INICIO = ["/misiones", "/logros", "/avances", "/avisos", "/premios"];
const SIN_MENU = ["/mi-semana/configurar", "/grabar/camara", "/comunidad"];
// Todo el registro va sin menú inferior
const SIN_MENU_PREFIJO = ["/registro"];
const GRIS = "text-[#8FA3C8]";

function GrabarIcon() {
  return (
    <span className="flex h-[21px] w-[21px] items-center justify-center rounded-full border-2 border-[#8FA3C8]">
      <span className="h-[9px] w-[9px] rounded-full bg-[#FF5A6E]" />
    </span>
  );
}

const lados = [
  { href: "/guiones", label: "Guiones", icon: <FileText size={21} strokeWidth={1.8} /> },
  { href: "/grabar", label: "Grabar", icon: <GrabarIcon /> },
  null, // espacio para Inicio
  { href: "/mi-semana", label: "Mi semana", icon: <CalendarDays size={21} strokeWidth={1.8} /> },
  { href: "/aprender", label: "Aprender", icon: <GraduationCap size={22} strokeWidth={1.8} /> },
];

/** Menú inferior de 5 botones, con Inicio destacado al centro. */
export default function BottomNav() {
  const pathname = usePathname();
  const enInicio = pathname === "/" || DEL_INICIO.some((r) => pathname.startsWith(r));

  // Pantallas de configuración: el diseño no lleva menú inferior
  if (SIN_MENU.includes(pathname) || SIN_MENU_PREFIJO.some((r) => pathname.startsWith(r))) return null;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-[430px]">
      <div className="relative h-[81px] border-t border-[#3B5A9A]/40 bg-[#0B1A44]/95 backdrop-blur-md">
        <ul className="grid h-[64px] grid-cols-5">
          {lados.map((item) => {
            if (!item) {
              return (
                <li key="inicio" className="relative flex justify-center">
                  <Link
                    href="/"
                    aria-label="Inicio"
                    className="absolute -top-[21px] flex flex-col items-center"
                  >
                    <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full border-[5px] border-[#0E1D4A] bg-[#3DB5E6] shadow-[0_0_18px_rgba(61,181,230,0.55)]">
                      <House size={26} strokeWidth={2.4} className="fill-[#0B1A44] text-[#0B1A44]" />
                    </span>
                    <span
                      className={`mt-[7px] text-[11.5px] leading-none ${enInicio ? "font-bold text-white" : GRIS}`}
                    >
                      Inicio
                    </span>
                  </Link>
                </li>
              );
            }
            const activo = pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex h-full flex-col items-center justify-end gap-[7px] pb-[2px] ${activo ? "text-[#3DB5E6]" : GRIS}`}
                >
                  {item.icon}
                  <span className={`text-[11.5px] leading-none ${activo ? "font-bold" : ""}`}>
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        {/* barra de inicio del teléfono */}
        <div className="absolute bottom-[8px] left-1/2 h-[4px] w-[120px] -translate-x-1/2 rounded-full bg-[#8FA3C8]/60" />
      </div>
    </nav>
  );
}
