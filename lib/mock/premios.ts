// Datos de ejemplo de Premios: decoraciones para la isla y beneficios reales.

export type IdDecoracion = "fuente" | "faroles" | "mascota" | "jardin" | "globo";

export type Decoracion = {
  id: IdDecoracion;
  nombre: string;
  precio: number;
  /** Ya la tienes puesta en tu isla */
  enIsla?: boolean;
  /** Se muestra con borde celeste */
  destacada?: boolean;
};

export const decoraciones: Decoracion[] = [
  { id: "fuente", nombre: "Fuente", precio: 300, destacada: true },
  { id: "faroles", nombre: "Faroles", precio: 200, enIsla: true },
  { id: "mascota", nombre: "Mascota", precio: 450 },
  { id: "jardin", nombre: "Jardín", precio: 600 },
  { id: "globo", nombre: "Globo", precio: 900 },
];

export type IconoBeneficio = "guion" | "perfil" | "llamada";

export type Beneficio = {
  id: string;
  icono: IconoBeneficio;
  titulo: string;
  detalle: string;
  precio: number;
};

/** Quién da los beneficios reales (se muestra como «Con …»). */
export const mentor = "Matías";

export const beneficios: Beneficio[] = [
  { id: "b1", icono: "guion", titulo: "Revisión de un guion", detalle: "Te devuelvo el guion con comentarios", precio: 800 },
  { id: "b2", icono: "perfil", titulo: "Auditoría de tu perfil", detalle: "Bio, destacados y primeros 9 posts", precio: 1200 },
  { id: "b3", icono: "llamada", titulo: "Llamada de 15 minutos", detalle: "Una duda puntual, cara a cara", precio: 1500 },
];
