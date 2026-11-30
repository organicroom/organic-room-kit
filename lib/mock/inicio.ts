// Datos de ejemplo para la pantalla de Inicio.
// Más adelante estos datos vendrán de Supabase; por ahora viven aquí.

export const NIVELES = [
  { numero: 1, nombre: "Consulta cerrada", xpMeta: 200 },
  { numero: 2, nombre: "En apertura", xpMeta: 500 },
  { numero: 3, nombre: "Primer camino", xpMeta: 1000 },
  { numero: 4, nombre: "En movimiento", xpMeta: 2000 },
  { numero: 5, nombre: "Consulta exitosa", xpMeta: 4000 },
] as const;

export const usuario = {
  nombre: "Camila Rojas",
  iniciales: "CR",
  profesion: "Kinesióloga",
  nivel: 1,
  xp: 40,
  racha: 1,
  monedas: 50,
};

export const avisosPendientes = {
  misiones: 3,
  avisos: 1,
};

export const llaveProximoNivel = {
  nombreNivel: "Puertas abiertas",
  titulo: "Crea tu estructura",
  detalle: "de prospección",
  hechas: 0,
  total: 1,
};

export const bloqueDeHoy = {
  tipo: "Día de grabación",
  hora: "19:00",
  hechos: 4,
  total: 6,
  unidad: "videos grabados",
};
