import Image from "next/image";

type Props = {
  /** Qué tan oscura es la capa sobre el cielo (0 a 1) */
  oscuridad?: number;
  /**
   * "estrellas": solo cielo estrellado (Guiones).
   * "anillo": cielo con el anillo y las nubes, como en Inicio pero más oscuro (Editor).
   */
  variante?: "estrellas" | "anillo";
};

/**
 * Fondo de cielo fijo, con capa oscura, para pantallas interiores.
 * Importante: la pantalla que lo use debe tener la clase `isolate` en su <main>.
 */
export default function SkyBackground({ oscuridad = 0.35, variante = "estrellas" }: Props) {
  const anillo = variante === "anillo";
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 mx-auto max-w-[430px] overflow-hidden bg-[#071233]">
      <Image
        src="/fondo-cielo.png"
        alt=""
        width={1084}
        height={1451}
        sizes={anillo ? "650px" : "1000px"}
        className={
          anillo
            ? "absolute left-1/2 top-[-170px] w-[650px] max-w-none -translate-x-[48%]"
            : "absolute left-1/2 top-[-60px] w-[1000px] max-w-none -translate-x-1/2"
        }
      />
      <div className="absolute inset-0" style={{ background: `rgba(7,18,51,${oscuridad})` }} />
      <div
        className={`absolute inset-x-0 bg-gradient-to-b from-transparent to-[#071233] ${
          anillo ? "top-[540px] h-[160px]" : "bottom-0 h-[260px]"
        }`}
      />
      {anillo && <div className="absolute inset-x-0 top-[700px] bottom-0 bg-[#071233]" />}
    </div>
  );
}
