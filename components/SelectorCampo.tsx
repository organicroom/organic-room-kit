import { ChevronRight } from "lucide-react";

type Props = {
  etiqueta: string;
  valor: string;
  opciones: readonly string[];
  onChange: (v: string) => void;
  /** Contexto para lectores de pantalla, por ejemplo "Guionar" */
  grupo: string;
};

/**
 * Campo con flecha (Día, Hora, Duración). Debajo lleva un <select> invisible,
 * así en el celular se abre el selector nativo, cómodo de usar con el dedo.
 */
export default function SelectorCampo({ etiqueta, valor, opciones, onChange, grupo }: Props) {
  return (
    <label className="block min-w-0">
      <span className="block text-[12px] text-[#A9BCE0]">{etiqueta}</span>
      <span className="relative mt-[4px] flex h-[44px] items-center justify-between rounded-[12px] border border-[#3B5A9A]/60 bg-[#12285C]/90 pl-[12px] pr-[8px] focus-within:ring-2 focus-within:ring-[#3DB5E6]">
        <span className="truncate text-[14.5px] font-bold">{valor}</span>
        <ChevronRight size={16} strokeWidth={2} className="shrink-0 text-[#C9D6F0]" />
        <select
          aria-label={`${grupo}: ${etiqueta}`}
          value={valor}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        >
          {opciones.map((o) => (
            <option key={o} value={o} className="bg-[#0B1A44] text-white">
              {o}
            </option>
          ))}
        </select>
      </span>
    </label>
  );
}
