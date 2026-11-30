import { miles } from "@/lib/formato";
import Moneda from "./Moneda";

/** Píldora con el saldo de monedas, arriba a la derecha (Misiones, Premios). */
export default function MonedasPill({ monedas }: { monedas: number }) {
  return (
    <div
      role="status"
      aria-label={`${miles(monedas)} monedas`}
      className="flex h-[34px] items-center gap-[10px] rounded-full border border-[#3B5A9A]/60 bg-[#0B1A44]/90 pl-[12px] pr-[22px]"
    >
      <Moneda size={20} />
      <span className="text-[14px] font-bold">{miles(monedas)}</span>
    </div>
  );
}
