// Datos de ejemplo de Avances: mapa de niveles, números y ranking.

/** Nivel en el que está Camila en estas pantallas (según el diseño de Avances). */
export const nivelActual = 3;

export const camino = [
  { nivel: 1, nombre: "Consulta cerrada", cuando: "Semana 1" },
  { nivel: 2, nombre: "En apertura", cuando: "Semanas 1 y 2" },
  { nivel: 3, nombre: "Primer camino", cuando: "Semanas 3 y 4" },
  { nivel: 4, nombre: "En movimiento", cuando: "Mes 2" },
  { nivel: 5, nombre: "Consulta exitosa", cuando: "Mes 3" },
] as const;

export const misNumeros = {
  videosPublicados: 18,
  conversaciones: 23,
  pacientesPorContenido: 2,
  semanasCompletas: 3,
};

// ---- Ranking ----

export const PERIODOS = [
  { valor: "semanal", texto: "Semanal" },
  { valor: "mensual", texto: "Mensual" },
  { valor: "historico", texto: "Histórico" },
] as const;
export type Periodo = (typeof PERIODOS)[number]["valor"];

export type Persona = {
  id: string;
  /** Nombre que se muestra en la tabla */
  nombre: string;
  iniciales: string;
  /** Color del avatar */
  color: string;
  nivel: number;
  profesion: string;
  /** Videos publicados en cada periodo (el ranking se ordena por esto) */
  videos: Record<Periodo, number>;
  /** Semanas completas */
  semanas: number;
  /** Pacientes por contenido; null si no los muestra */
  pacientes: number | null;
  /** Es la persona que usa la app */
  esTu?: boolean;
};

export const personas: Persona[] = [
  {
    id: "p1",
    nombre: "Daniela",
    iniciales: "DP",
    color: "#4CD9A0",
    nivel: 5,
    profesion: "Nutricionista",
    videos: { semanal: 6, mensual: 26, historico: 61 },
    semanas: 7,
    pacientes: 9,
  },
  {
    id: "p2",
    nombre: "Tomás",
    iniciales: "TR",
    color: "#B58CFF",
    nivel: 4,
    profesion: "Psicólogo",
    videos: { semanal: 6, mensual: 24, historico: 55 },
    semanas: 5,
    pacientes: 3,
  },
  {
    id: "p3",
    nombre: "Fernanda",
    iniciales: "FS",
    color: "#FF8FB8",
    nivel: 4,
    profesion: "Fonoaudióloga",
    videos: { semanal: 5, mensual: 18, historico: 47 },
    semanas: 4,
    pacientes: null,
  },
  {
    id: "p4",
    nombre: "Camila",
    iniciales: "CR",
    color: "#3DB5E6",
    nivel: 3,
    profesion: "Kinesióloga",
    videos: { semanal: 4, mensual: 19, historico: 42 },
    semanas: 3,
    pacientes: 2,
    esTu: true,
  },
  {
    id: "p5",
    nombre: "Ignacio",
    iniciales: "IM",
    color: "#FFC857",
    nivel: 3,
    profesion: "Kinesiólogo",
    videos: { semanal: 4, mensual: 14, historico: 33 },
    semanas: 2,
    pacientes: 1,
  },
  {
    id: "p6",
    nombre: "Paula",
    iniciales: "PR",
    color: "#4F9BFF",
    nivel: 2,
    profesion: "Psicóloga",
    videos: { semanal: 3, mensual: 11, historico: 21 },
    semanas: 2,
    pacientes: null,
  },
];

export const notaRanking = "Cada usuario decide si muestra sus pacientes en el ranking";
