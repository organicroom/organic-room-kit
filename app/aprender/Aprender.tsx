"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import SegmentedTabs from "@/components/SegmentedTabs";
import { planCursos, planHerramientas } from "@/lib/mock/aprender";
import Cursos from "./Cursos";
import Herramientas from "./Herramientas";

type Pestana = "cursos" | "herramientas";

export default function Aprender() {
  // /aprender?tab=herramientas abre directo en Herramientas
  const inicial: Pestana = useSearchParams().get("tab") === "herramientas" ? "herramientas" : "cursos";
  const [pestana, setPestana] = useState<Pestana>(inicial);

  return (
    <>
      <header>
        <h1 className="text-[26px] font-bold leading-none">Aprender</h1>
        <p className="mt-[6px] text-[13px] text-[#A9BCE0]">
          Tu plan: {pestana === "cursos" ? planCursos : planHerramientas}
        </p>
      </header>

      <div className="mt-[14px]">
        <SegmentedTabs
          etiqueta="Aprender"
          activa={pestana}
          onChange={setPestana}
          opciones={[
            { valor: "cursos", texto: "Cursos" },
            { valor: "herramientas", texto: "Herramientas" },
          ]}
        />
      </div>

      {pestana === "cursos" ? <Cursos /> : <Herramientas />}
    </>
  );
}
