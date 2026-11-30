const ALTURAS_AUDIO = [6, 10, 16, 9, 22, 14, 26, 14, 20, 10, 16, 8, 12, 6, 10];
const ALTURAS_ESCUCHA = [8, 16, 10, 24, 14, 28, 12, 22, 10, 18, 8, 14];

type Props = {
  /** "audio": forma fija de un mensaje de voz; "escucha": barras que se mueven */
  modo: "audio" | "escucha";
  /** Color de las barras */
  color: string;
  className?: string;
};

/** Barras de sonido: forma fija en los audios y animada mientras se escucha. */
export default function Onda({ modo, color, className = "" }: Props) {
  const alturas = modo === "audio" ? ALTURAS_AUDIO : ALTURAS_ESCUCHA;
  return (
    <span aria-hidden className={`flex items-center gap-[4px] ${className}`}>
      {alturas.map((h, i) => (
        <span
          key={i}
          className={`w-[3.5px] rounded-full ${modo === "escucha" ? "onda-barra" : ""}`}
          style={{ height: h, background: color, animationDelay: `${i * 0.07}s` }}
        />
      ))}
    </span>
  );
}
