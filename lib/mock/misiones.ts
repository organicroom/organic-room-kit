// Datos de ejemplo de Misiones: las de la semana y «Mi camino».

export const monedasMisiones = 1240;

export const racha = {
  semanas: 3,
  /** Meta del próximo logro, en semanas */
  logro: 4,
};

export type TipoMision = "guionar" | "grabar" | "editar" | "registrar";

export type MisionSemana = {
  id: string;
  tipo: TipoMision;
  titulo: string;
  hechos: number;
  total: number;
  xp: number;
  monedas: number;
};

export const misionesSemana: MisionSemana[] = [
  { id: "m1", tipo: "guionar", titulo: "Deja 3 guiones listos", hechos: 3, total: 3, xp: 90, monedas: 30 },
  { id: "m2", tipo: "grabar", titulo: "Graba 6 videos", hechos: 4, total: 6, xp: 180, monedas: 60 },
  { id: "m3", tipo: "editar", titulo: "Edita y programa 6 videos", hechos: 0, total: 6, xp: 150, monedas: 50 },
  { id: "m4", tipo: "registrar", titulo: "Registra tus conversaciones y pacientes", hechos: 0, total: 1, xp: 40, monedas: 20 },
];

export const bonoSemana = {
  titulo: "Bono semana completa",
  detalle: "+100 monedas y +1 semana de racha",
};

export const cierreSemana = "Cierra el domingo";

// ---- Mi camino ----

export const plan = "Profesional";

export type MisionCamino = {
  id: string;
  titulo: string;
  /** Si ya está hecha */
  hecha?: boolean;
  /** Si tiene avance numérico (23/50) */
  avance?: { hechos: number; total: number };
  /** Monedas de premio, si no tiene avance */
  monedas?: number;
};

export const caminoParaTodos: MisionCamino[] = [
  { id: "k1", titulo: "Curso de iniciación", hecha: true },
  { id: "k2", titulo: "Curso básico de contenido", hecha: true },
  { id: "k3", titulo: "Mini Big Domino y matriz simple", monedas: 100 },
  { id: "k4", titulo: "Conversaciones · 50 y 100", avance: { hechos: 23, total: 50 } },
  { id: "k5", titulo: "Pacientes · 10 y 50", avance: { hechos: 2, total: 10 } },
];

export const caminoProfesional: MisionCamino[] = [
  { id: "k6", titulo: "Curso completo de contenido", avance: { hechos: 4, total: 10 } },
];

export const caminoOrganicRoom: string[] = [
  "Big Domino Offer y matriz completa",
  "Estructura de prospección",
  "Campaña en Meta",
  "Completar SAP",
  "Completar SOAP",
];
