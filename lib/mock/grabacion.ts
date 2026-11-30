// Datos de ejemplo del Día de grabación.
import type { Formato } from "@/lib/contenido";

export const diaGrabacion = {
  cuando: "Hoy 19:00 · 2 horas",
  /** Cuántos videos de cada tipo pide la semana */
  metaConGuion: 3,
  metaYapping: 3,
};

export type ConGuionItem = {
  /** Id del guion en lib/mock/contenidos.ts, para el botón «Ver» */
  id: string;
  titulo: string;
  formato: Formato;
  grabado: boolean;
};

export const conGuion: ConGuionItem[] = [
  { id: "c1", titulo: "3 mitos del dolor lumbar", formato: "Hablando a cámara", grabado: true },
  { id: "c2", titulo: "Rodilla al subir escaleras", formato: "Pizarra", grabado: true },
  { id: "c5", titulo: "Error común al estirar", formato: "Pantalla verde", grabado: true },
];

export type YappingItem =
  | { numero: number; grabado: true; id: string; titulo: string; formato: Formato }
  | { numero: number; grabado: false };

export const yapping: YappingItem[] = [
  { numero: 1, grabado: true, id: "c3", titulo: "Mi rutina de 5 min para la espalda", formato: "Selfie" },
  { numero: 2, grabado: false },
  { numero: 3, grabado: false },
];

/** Idea que se graba por defecto en la cámara cuando no se elige un tema. */
export const ideaPorDefecto = {
  yapping: "Mi rutina de 5 min para la espalda",
  conGuion: "3 mitos del dolor lumbar",
};

/** Duración máxima de una toma, en segundos. */
export const LIMITE_TOMA = 120;

/** Líneas de ayuda que se muestran con el botón «Guion» de la cámara. */
export const guionEnPantalla = [
  "Gancho: ¿Te dijeron que tu dolor de espalda es por cargar peso?",
  "Mito 1: el reposo absoluto empeora el dolor.",
  "Mito 2: el crujido no significa que algo se salió de lugar.",
  "Cierre: escríbeme «DOLOR» y lo revisamos.",
];
