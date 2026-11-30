import { Check, Flame, Lock, MessageCircle, UserRound, Video } from "lucide-react";
import Isla from "@/components/Isla";
import { camino, misNumeros, nivelActual } from "@/lib/mock/avances";

// Posición de cada nivel dentro del mapa (alto total: 470 px).
// Izquierda = isla a la izquierda y tarjeta a la derecha; derecha = al revés.
const POSICION: Record<number, { lado: "izq" | "der"; islaTop: number; tarjetaTop: number }> = {
  5: { lado: "izq", islaTop: 2, tarjetaTop: 22 },
  4: { lado: "der", islaTop: 89, tarjetaTop: 117 },
  3: { lado: "izq", islaTop: 186, tarjetaTop: 209 },
  2: { lado: "der", islaTop: 276, tarjetaTop: 302 },
  1: { lado: "izq", islaTop: 348, tarjetaTop: 381 },
};

// Piedras del camino entre un nivel y el siguiente: [izquierda %, arriba px]
const PIEDRAS: { entre: number; puntos: [number, number][] }[] = [
  { entre: 4, puntos: [[38.7, 104], [46, 110], [53.8, 117]] }, // 4 → 5
  { entre: 3, puntos: [[46.5, 211], [53, 201], [61, 199]] }, // 3 → 4
  { entre: 2, puntos: [[38.7, 290], [46, 296], [53.8, 301]] }, // 2 → 3
  { entre: 1, puntos: [[61.7, 378], [46, 388], [39, 391]] }, // 1 → 2
];

const NUMEROS = [
  { clave: "videosPublicados", texto: "Videos publicados", icono: Video, color: "#4F9BFF", fondo: "#1B2C6B" },
  { clave: "conversaciones", texto: "Conversaciones", icono: MessageCircle, color: "#4F9BFF", fondo: "#1B2C6B" },
  { clave: "pacientesPorContenido", texto: "Pacientes por contenido", icono: UserRound, color: "#4CD9A0", fondo: "#14403F" },
  { clave: "semanasCompletas", texto: "Semanas completas", icono: Flame, color: "#FF8A3D", fondo: "#4A2A2E" },
] as const;

export default function MapaCamino() {
  return (
    <div role="tabpanel" id="panel-mapa" aria-labelledby="tab-mapa">
      {/* Mapa */}
      <div className="relative -mx-[2px] mt-[8px] h-[470px]">
        {/* Piedras del camino (de atrás hacia adelante) */}
        {PIEDRAS.map(({ entre, puntos }) =>
          puntos.map(([x, y], i) => (
            <span
              key={`${entre}-${i}`}
              aria-hidden
              className={`absolute h-[10px] w-[22px] -translate-x-1/2 rounded-[50%] ${
                entre < nivelActual
                  ? "bg-[#CFEBFF] shadow-[0_0_10px_rgba(130,210,255,0.7)]"
                  : "bg-[#5A6F99]/80"
              }`}
              style={{ left: `${x}%`, top: y }}
            />
          )),
        )}

        {camino.map((n) => {
          const pos = POSICION[n.nivel];
          const hecho = n.nivel < nivelActual;
          const actual = n.nivel === nivelActual;
          const bloqueado = n.nivel > nivelActual;
          const izq = pos.lado === "izq";

          return (
            <div key={n.nivel}>
              {/* Isla */}
              <div className="absolute w-[31%]" style={{ top: pos.islaTop, left: izq ? "10%" : "58%" }}>
                <Isla nivel={n.nivel} bloqueada={bloqueado} className="w-full" />
                {bloqueado && (
                  <span className="absolute left-[45%] top-[42%] flex h-[26px] w-[26px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#3B5A9A]/70 bg-[#0B1A44]">
                    <Lock size={13} strokeWidth={2.2} className="text-[#C9D6F0]" />
                  </span>
                )}
              </div>

              {/* Tarjeta del nivel */}
              <div
                className={`absolute w-[31.5%] rounded-[12px] border bg-[#0B1A44]/95 px-[9px] pb-[7px] pt-[6px] ${
                  actual
                    ? "border-[#3DB5E6]"
                    : hecho
                      ? "border-[#4CD9A0]/80"
                      : "border-[#3B5A9A]/50"
                }`}
                style={{ top: pos.tarjetaTop, left: izq ? "44.5%" : "24.5%" }}
              >
                {actual && (
                  <span className="absolute -top-[19px] left-0 flex h-[19px] items-center rounded-t-[8px] rounded-b-[2px] bg-white px-[12px] text-[11px] font-bold leading-none text-[#0B1A44]">
                    Tú
                  </span>
                )}
                <p
                  className={`text-[9px] font-bold uppercase tracking-[0.16em] ${
                    actual ? "text-[#3DB5E6]" : hecho ? "text-[#4CD9A0]" : "text-[#8FA3C8]"
                  }`}
                >
                  Nivel {n.nivel}
                </p>
                <p className={`mt-[1px] whitespace-nowrap text-[12.5px] font-bold leading-tight ${bloqueado ? "text-[#C9D6F0]" : ""}`}>
                  {n.nombre}
                </p>
                <p className="text-[11.5px] leading-tight text-[#C9D6F0]">{n.cuando}</p>
                {hecho && (
                  <span className="absolute right-[7px] top-[6px] flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#4CD9A0]">
                    <Check size={11} strokeWidth={3.4} className="text-[#0B1A44]" />
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tus números */}
      <div className="mt-[6px] flex items-baseline justify-between gap-[10px]">
        <h2 className="shrink-0 text-[16px] font-bold">Tus números</h2>
        <p className="text-right text-[10.5px] leading-tight text-[#A9BCE0]">
          Las semanas y meses son del programa Organic Room
        </p>
      </div>
      <ul className="mt-[8px] grid grid-cols-2 gap-[10px]">
        {NUMEROS.map(({ clave, texto, icono: Icono, color, fondo }) => (
          <li
            key={clave}
            className="flex items-center gap-[10px] rounded-[16px] border border-[#3B5A9A]/55 bg-[#0B1A44]/95 px-[12px] py-[12px]"
          >
            <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full" style={{ background: fondo }}>
              <Icono size={17} strokeWidth={2} style={{ color }} />
            </span>
            <div className="min-w-0">
              <p className="text-[20px] font-bold leading-none">{misNumeros[clave]}</p>
              <p className="mt-[3px] text-[11.5px] leading-tight text-[#C9D6F0]">{texto}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
