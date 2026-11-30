import Image from "next/image";

type Props = {
  /** Nivel de la consulta, de 1 a 5 */
  nivel: number;
  /** Si es true se ve en grises (nivel todavía bloqueado) */
  bloqueada?: boolean;
  /** Controla el tamaño: por ejemplo "w-[46px]" o "w-full" */
  className?: string;
};

/**
 * Isla de un nivel, recortada para quitar el espacio transparente y el aro de luz de la imagen.
 * Se adapta al ancho que le des con `className`.
 */
export default function Isla({ nivel, bloqueada = false, className = "w-[46px]" }: Props) {
  return (
    <span
      aria-hidden
      className={`relative block aspect-[1084/940] overflow-hidden ${
        bloqueada ? "opacity-90 brightness-[0.8] grayscale" : ""
      } ${className}`}
    >
      <Image
        src={`/islas/nivel-${nivel}.png`}
        alt=""
        width={1084}
        height={1451}
        sizes="140px"
        className="absolute left-0 top-[-14.4%] h-auto w-full max-w-none"
      />
    </span>
  );
}
