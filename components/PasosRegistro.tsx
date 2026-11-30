import { TOTAL_PASOS } from "@/lib/mock/registro";

/** Barra de 4 segmentos y texto «Paso X de 4» arriba de cada pantalla del registro. */
export default function PasosRegistro({ paso }: { paso: number }) {
  return (
    <div>
      <div
        role="progressbar"
        aria-label="Avance del registro"
        aria-valuemin={1}
        aria-valuemax={TOTAL_PASOS}
        aria-valuenow={paso}
        className="flex gap-[6px]"
      >
        {Array.from({ length: TOTAL_PASOS }, (_, i) => (
          <span key={i} className={`h-[5px] flex-1 rounded-full ${i < paso ? "bg-[#3DB5E6]" : "bg-[#1E2A5C]"}`} />
        ))}
      </div>
      <p className="mt-[12px] text-[13px] text-[#A9BCE0]">
        Paso {paso} de {TOTAL_PASOS}
      </p>
    </div>
  );
}
