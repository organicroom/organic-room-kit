import { Funnel, Mic, Plus, Search } from "lucide-react";
import MetaSemanalBar from "@/components/MetaSemanalBar";
import SkyBackground from "@/components/SkyBackground";
import { contenidos, metaSemana } from "@/lib/mock/contenidos";
import GuionesLista from "./GuionesLista";

export const metadata = { title: "Guiones · Organic Room" };

export default function Guiones() {
  const { conGuion, yapping, diasRestantes } = metaSemana;
  const hechos = conGuion.hechos + yapping.hechos;
  const total = conGuion.meta + yapping.meta;
  const pct = Math.round((hechos / total) * 100);

  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] px-[16px] pb-[190px] pt-[36px]">
      <SkyBackground />

      {/* Título y acciones */}
      <header className="flex items-center justify-between">
        <h1 className="text-[26px] font-bold leading-none">Guiones</h1>
        <div className="-mr-[10px] flex">
          <button type="button" aria-label="Buscar" className="flex h-[44px] w-[44px] items-center justify-center">
            <Search size={21} strokeWidth={2} />
          </button>
          <button type="button" aria-label="Filtrar" className="flex h-[44px] w-[44px] items-center justify-center">
            <Funnel size={21} strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* Meta de la semana */}
      <section className="mt-[18px]">
        <h2 className="text-[14px] font-semibold">Meta de la semana</h2>
        <p className="mt-[2px] text-[40px] font-bold leading-[1.05] tracking-tight">
          {pct}
          <span className="font-normal">%</span>
        </p>
        <div className="mt-[8px]">
          <MetaSemanalBar hechos={hechos} total={total} />
        </div>
        <div className="mt-[6px] flex items-center gap-[20px] text-[12.5px]">
          <span className="flex items-center gap-[7px]">
            <span className="h-[8px] w-[8px] rounded-full bg-[#3DB5E6]" />
            Con guion {conGuion.hechos}/{conGuion.meta}
          </span>
          <span className="flex items-center gap-[7px]">
            <span className="h-[8px] w-[8px] rounded-full bg-[#A3ACBE]" />
            Yapping {yapping.hechos}/{yapping.meta}
          </span>
          <span className="ml-auto text-[#A9BCE0]">Quedan {diasRestantes} días</span>
        </div>
      </section>

      <GuionesLista contenidos={contenidos} />

      {/* Botón Nueva idea, fijo sobre el menú (deja espacio a Jarvis a la derecha) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-[120px] z-30 mx-auto max-w-[430px] pl-[16px] pr-[80px]">
        <div className="pointer-events-auto flex h-[46px] items-center rounded-[14px] border-[1.5px] border-dashed border-[#3DB5E6]/60 bg-[#0B1A44]/90 backdrop-blur-sm">
          <button type="button" className="flex h-full flex-1 items-center gap-[10px] pl-[16px] text-[15px] font-semibold text-[#3DB5E6]">
            <Plus size={20} strokeWidth={2.4} />
            Nueva idea
          </button>
          <button
            type="button"
            aria-label="Dictar nueva idea"
            className="flex h-[44px] w-[48px] items-center justify-center"
          >
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#16306A] text-[#3DB5E6]">
              <Mic size={17} strokeWidth={2.2} />
            </span>
          </button>
        </div>
      </div>
    </main>
  );
}
