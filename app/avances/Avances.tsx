"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Map, Trophy } from "lucide-react";
import SegmentedTabs from "@/components/SegmentedTabs";
import MapaCamino from "./MapaCamino";
import Ranking from "./Ranking";

type Pestana = "mapa" | "ranking";

export default function Avances() {
  const [pestana, setPestana] = useState<Pestana>("mapa");

  return (
    <>
      <header className="flex items-center gap-[2px]">
        <Link href="/" aria-label="Volver al Inicio" className="-ml-[12px] flex h-[44px] w-[44px] items-center justify-center">
          <ChevronLeft size={26} strokeWidth={2.2} />
        </Link>
        <h1 className="text-[26px] font-bold leading-none">Avances</h1>
      </header>

      <div className="mt-[12px]">
        <SegmentedTabs
          etiqueta="Vista de avances"
          activa={pestana}
          onChange={setPestana}
          opciones={[
            { valor: "mapa", texto: "Mi camino", icono: <Map size={18} strokeWidth={2} />, acento: "celeste" },
            { valor: "ranking", texto: "Ranking", icono: <Trophy size={18} strokeWidth={2} />, acento: "dorado" },
          ]}
        />
      </div>

      {pestana === "mapa" ? <MapaCamino /> : <Ranking />}
    </>
  );
}
