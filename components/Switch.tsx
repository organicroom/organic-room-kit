type Props = {
  etiqueta: string;
  activo: boolean;
  onChange: (v: boolean) => void;
};

/** Fila con texto e interruptor (encendido = celeste). */
export default function Switch({ etiqueta, activo, onChange }: Props) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={activo}
      onClick={() => onChange(!activo)}
      className="flex h-[48px] min-w-0 flex-1 items-center justify-between gap-[6px] rounded-[16px] bg-[#12285C]/80 px-[14px] text-left"
    >
      <span className="truncate text-[13px]">{etiqueta}</span>
      <span
        className={`relative h-[24px] w-[40px] shrink-0 rounded-full transition-colors ${
          activo ? "bg-[#3DB5E6]" : "bg-[#3A4A78]"
        }`}
      >
        <span
          className={`absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white shadow transition-all ${
            activo ? "left-[19px]" : "left-[3px]"
          }`}
        />
      </span>
    </button>
  );
}
