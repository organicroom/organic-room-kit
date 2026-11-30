// Datos de ejemplo de Mi semana y Configura tu semana.
// "Hoy" es fijo (miércoles 25) para que la pantalla se vea siempre igual que el diseño.

export const DIAS_SEMANA = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"] as const;
export type DiaSemana = (typeof DIAS_SEMANA)[number];

export const semana = {
  /** Primer día (lunes) y último (domingo), AAAA-MM-DD */
  inicio: "2026-11-23",
  rango: "23 al 29 de noviembre",
  /** Fechas de cada día, de lunes a domingo */
  numeros: [23, 24, 25, 26, 27, 28, 29],
  /** Posición de hoy dentro de la semana (0 = lunes) */
  hoy: 2,
};

export type Momento = {
  dia: DiaSemana;
  hora: string; // "19:00"
  duracion: string; // "2 h"
};

/** Los tres momentos fijos de la semana. */
export const configSemana: { guionar: Momento; grabar: Momento; editar: Momento } = {
  guionar: { dia: "Lunes", hora: "19:00", duracion: "2 h" },
  grabar: { dia: "Miércoles", hora: "19:00", duracion: "2 h" },
  editar: { dia: "Sábado", hora: "10:00", duracion: "2 h" },
};

/** Avance de cada momento. */
export const avanceSemana = {
  guionar: { hechos: 3, total: 3 },
  grabar: { hechos: 4, total: 6, faltanYapping: 2 },
  editar: { hechos: 0, total: 6 },
};

export const recordatorio = {
  titulo: "Recordatorio enviado",
  detalle: "Hoy 18:30 · «En 30 min grabas»",
};

export const googleCalendar = {
  conectado: true,
  correo: "camila.rojas@gmail.com",
};

export const recordatoriosIniciales = {
  diaAnterior: true,
  treintaMinutos: true,
};

export const HORAS = Array.from({ length: 36 }, (_, i) => {
  const total = 6 * 60 + i * 30; // de 06:00 a 23:30
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
});

export const DURACIONES = ["30 min", "1 h", "1 h 30 min", "2 h", "3 h", "4 h"];
