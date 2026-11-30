// Definiciones fijas de los contenidos: estados, tipos y formatos con su color.

export const ESTADOS = ["Idea", "Guion", "Grabado", "Editado", "Publicado"] as const;
export type Estado = (typeof ESTADOS)[number];

export type Tipo = "Con guion" | "Yapping";

export const FORMATOS = [
  "POV",
  "Hablando a cámara",
  "Varias escenas",
  "Pantalla verde",
  "Entrevista",
  "Reacción",
  "Pantalla dividida",
  "VLOG",
  "Personajes",
  "Pizarra",
  "Selfie",
  "Frase/Copy",
  "Stocks",
  "Remix",
  "Voz en off",
] as const;
export type Formato = (typeof FORMATOS)[number];

/** Color de fondo del chip de cada formato (texto siempre blanco). */
export const COLOR_FORMATO: Record<Formato, string> = {
  POV: "#6B2545",
  "Hablando a cámara": "#6A3826",
  "Varias escenas": "#1F4E79",
  "Pantalla verde": "#4A4A4F",
  Entrevista: "#4E3A75",
  Reacción: "#7A5E12",
  "Pantalla dividida": "#1E5A55",
  VLOG: "#2E5E3A",
  Personajes: "#6B2E6B",
  Pizarra: "#74302A",
  Selfie: "#85480F",
  "Frase/Copy": "#3A4E6B",
  Stocks: "#3D5229",
  Remix: "#3B3F8C",
  "Voz en off": "#7A3550",
};

/** Colores del chip de estado: [texto, fondo]. */
export const COLOR_ESTADO: Record<Estado, { texto: string; fondo: string }> = {
  Idea: { texto: "#A3ACBE", fondo: "rgba(163,172,190,0.16)" },
  Guion: { texto: "#B58CFF", fondo: "rgba(181,140,255,0.18)" },
  Grabado: { texto: "#FFC857", fondo: "rgba(255,200,87,0.20)" },
  Editado: { texto: "#4F9BFF", fondo: "rgba(79,155,255,0.20)" },
  Publicado: { texto: "#4CD9A0", fondo: "rgba(76,217,160,0.18)" },
};
