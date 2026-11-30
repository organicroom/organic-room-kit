// Datos de ejemplo de Aprender: cursos, herramientas y la lección abierta.

export const planCursos = "Profesional";
export const planHerramientas = "Organic Room";

export const continuar = {
  banner: "Ganchos que detienen el scroll",
  curso: "Curso completo de contenido",
  modulo: 2,
  leccion: 4,
  titulo: "El gancho visual",
  porcentaje: 40,
};

export type Curso = {
  id: string;
  titulo: string;
  plan: "Para todos" | "Profesional";
  lecciones: number;
  porcentaje: number;
  /** Colores de la portada: [arriba-izquierda, abajo-derecha] */
  portada: [string, string];
};

export const cursos: Curso[] = [
  { id: "iniciacion", titulo: "Curso de iniciación", plan: "Para todos", lecciones: 6, porcentaje: 100, portada: ["#4CD9A0", "#1F7A4E"] },
  { id: "basico", titulo: "Curso básico de contenido", plan: "Para todos", lecciones: 12, porcentaje: 80, portada: ["#6FA8F5", "#2F5CA8"] },
  { id: "domino", titulo: "Mini Big Domino Offer", plan: "Para todos", lecciones: 5, porcentaje: 20, portada: ["#B58CFF", "#5E3A9A"] },
  { id: "completo", titulo: "Curso completo de contenido", plan: "Profesional", lecciones: 24, porcentaje: 40, portada: ["#2FD8FF", "#1E6BFF"] },
];

// ---- Herramientas ----

export type Estrategia = {
  id: string;
  titulo: string;
  url: string;
  detalle: string;
};

export const estrategia: Estrategia[] = [
  { id: "bigdomino", titulo: "Big Domino Offer", url: "bigdomino.thenextacquisition.com", detalle: "Arma tu oferta y descarga tu PDF" },
  { id: "lab", titulo: "Lab", url: "lab.thenextacquisition.com", detalle: "Crea tu estructura de prospección" },
];

export const pdfSubido = {
  titulo: "Mi Big Domino Offer (PDF)",
  detalle: "Subido el 20 nov · Matriz de ángulos creada",
};

export const plantillas = [
  { id: "t1", titulo: "Plantilla de ganchos", detalle: "PDF · 120 frases" },
  { id: "t2", titulo: "Plantilla de guion", detalle: "Doc editable" },
  { id: "t3", titulo: "Checklist de grabación", detalle: "PDF · luz, audio, encuadre" },
];

// ---- Lección ----

export const leccionAbierta = {
  modulo: 2,
  numero: 4,
  titulo: "El gancho visual",
  descripcion: "Los primeros 3 segundos deciden si se quedan. Aprende 5 formas de detener el scroll sin decir nada.",
  /** Segundos vistos y duración total del video */
  visto: 192,
  duracion: 520,
  plantilla: "Plantilla de ganchos",
  mision: { texto: "Usa un gancho visual en tu próximo yapping", monedas: 20 },
  tituloModulo: "Partes de un video",
  coach: "Pregúntale al coach sobre esta lección",
};

export type LeccionModulo = {
  numero: number;
  titulo: string;
  /** Duración en segundos */
  duracion: number;
  hecha?: boolean;
};

export const leccionesModulo: LeccionModulo[] = [
  { numero: 1, titulo: "Por qué importa el gancho", duracion: 4 * 60 + 20, hecha: true },
  { numero: 2, titulo: "El gancho verbal", duracion: 7 * 60 + 45, hecha: true },
  { numero: 3, titulo: "El gancho escrito", duracion: 5 * 60 + 30, hecha: true },
  { numero: 4, titulo: "El gancho visual", duracion: 8 * 60 + 40 },
  { numero: 5, titulo: "El desarrollo", duracion: 9 * 60 + 5 },
  { numero: 6, titulo: "El cierre y la llamada a la acción", duracion: 6 * 60 + 50 },
  { numero: 7, titulo: "Cómo medir tus ganchos", duracion: 5 * 60 + 10 },
];
