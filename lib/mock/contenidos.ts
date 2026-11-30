// Datos de ejemplo de los contenidos (guiones y yapping) de la semana.
import type { Estado, Formato, Tipo } from "@/lib/contenido";

export type Contenido = {
  id: string;
  titulo: string;
  tipo: Tipo;
  formato: Formato;
  estado: Estado;
  /** Fecha de creación en formato AAAA-MM-DD */
  creado: string;
  /** Cuándo se graba (fecha y hora local), si ya está agendado */
  grabar?: string;
  /** Texto del guion en HTML (títulos, párrafos, negritas, listas) */
  cuerpo?: string;
};

export const contenidos: Contenido[] = [
  {
    id: "c1",
    titulo: "3 mitos del dolor lumbar",
    tipo: "Con guion",
    formato: "Hablando a cámara",
    estado: "Guion",
    creado: "2026-11-24",
    grabar: "2026-11-26T19:00",
    cuerpo: `
<h3>Gancho</h3>
<p>¿Te dijeron que tu dolor de espalda es por cargar peso? Hay 3 mitos que te están manteniendo con dolor.</p>
<h3>Mito 1: el reposo absoluto</h3>
<p>Quedarte en cama más de dos días empeora el dolor. El movimiento suave es parte del tratamiento.</p>
<h3>Mito 2: el crujido es la columna</h3>
<p>Ese sonido no significa que algo se salió de lugar.</p>
<h3>Cierre</h3>
<p>Si llevas más de 3 semanas con dolor, escríbeme «DOLOR» y lo revisamos.</p>`,
  },
  {
    id: "c2",
    titulo: "Rodilla al subir escaleras",
    tipo: "Con guion",
    formato: "Pizarra",
    estado: "Grabado",
    creado: "2026-11-23",
    grabar: "2026-11-25T18:30",
    cuerpo: `
<h3>Gancho</h3>
<p>Si te duele la rodilla al subir escaleras, mira esto antes de dejar de subirlas.</p>
<h3>Explicación</h3>
<p>La rótula soporta hasta tres veces tu peso en cada escalón.</p>
<h3>Cierre</h3>
<p>Guarda este video y pruébalo esta semana.</p>`,
  },
  {
    id: "c3",
    titulo: "Mi rutina de 5 min para la espalda",
    tipo: "Yapping",
    formato: "Selfie",
    estado: "Publicado",
    creado: "2026-11-22",
  },
  {
    id: "c4",
    titulo: "Lo que nadie te dice de la tendinitis",
    tipo: "Yapping",
    formato: "POV",
    estado: "Idea",
    creado: "2026-11-22",
  },
  {
    id: "c5",
    titulo: "Error común al estirar",
    tipo: "Con guion",
    formato: "Pantalla verde",
    estado: "Editado",
    creado: "2026-11-21",
  },
];

/** Avance de la meta semanal: 3 videos con guion + 3 yapping. */
export const metaSemana = {
  conGuion: { hechos: 1, meta: 3 },
  yapping: { hechos: 1, meta: 3 },
  diasRestantes: 3,
};

export function buscarContenido(id: string) {
  return contenidos.find((c) => c.id === id);
}

