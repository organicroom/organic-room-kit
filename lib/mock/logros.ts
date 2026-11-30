// Datos de ejemplo de Logros (medallas por categoría).

export type Categoria = "constancia" | "captacion" | "contenido";
export type IconoLogro = "racha" | "video" | "conversacion" | "paciente" | "publicidad" | "viral" | "seguidores";

export type Logro = {
  id: string;
  categoria: Categoria;
  icono: IconoLogro;
  /** Primera línea (en negrita) y segunda línea del nombre */
  linea1: string;
  linea2: string;
  desbloqueado: boolean;
  /** Avance hacia el logro, si todavía está bloqueado */
  avance?: { hechos: number; total: number };
  /** Monedas que da al desbloquearlo */
  monedas: number;
};

export const CATEGORIAS: { clave: Categoria; titulo: string; color: string }[] = [
  { clave: "constancia", titulo: "Constancia", color: "#FF8A3D" },
  { clave: "captacion", titulo: "Captación", color: "#4CD9A0" },
  { clave: "contenido", titulo: "Contenido", color: "#3DB5E6" },
];

export const logros: Logro[] = [
  // Constancia
  { id: "l1", categoria: "constancia", icono: "racha", linea1: "2 semanas", linea2: "de racha", desbloqueado: true, monedas: 50 },
  { id: "l2", categoria: "constancia", icono: "racha", linea1: "4 semanas", linea2: "de racha", desbloqueado: false, avance: { hechos: 3, total: 4 }, monedas: 50 },
  { id: "l3", categoria: "constancia", icono: "racha", linea1: "8 semanas", linea2: "de racha", desbloqueado: false, avance: { hechos: 3, total: 8 }, monedas: 50 },
  { id: "l4", categoria: "constancia", icono: "video", linea1: "50 videos", linea2: "publicados", desbloqueado: false, avance: { hechos: 18, total: 50 }, monedas: 50 },
  // Captación
  { id: "l5", categoria: "captacion", icono: "conversacion", linea1: "10", linea2: "conversaciones", desbloqueado: true, monedas: 50 },
  { id: "l6", categoria: "captacion", icono: "conversacion", linea1: "50", linea2: "conversaciones", desbloqueado: false, avance: { hechos: 23, total: 50 }, monedas: 50 },
  { id: "l7", categoria: "captacion", icono: "paciente", linea1: "Primer", linea2: "paciente", desbloqueado: true, monedas: 50 },
  { id: "l8", categoria: "captacion", icono: "paciente", linea1: "5", linea2: "pacientes", desbloqueado: false, avance: { hechos: 2, total: 5 }, monedas: 50 },
  // Contenido
  { id: "l9", categoria: "contenido", icono: "publicidad", linea1: "Primer video", linea2: "en publicidad", desbloqueado: true, monedas: 50 },
  { id: "l10", categoria: "contenido", icono: "viral", linea1: "Primer", linea2: "video viral", desbloqueado: true, monedas: 50 },
  { id: "l11", categoria: "contenido", icono: "seguidores", linea1: "Mil", linea2: "seguidores", desbloqueado: false, avance: { hechos: 640, total: 1000 }, monedas: 50 },
  { id: "l12", categoria: "contenido", icono: "video", linea1: "1ª semana", linea2: "completa", desbloqueado: true, monedas: 50 },
];
