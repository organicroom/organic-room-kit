// Datos de ejemplo de Avisos (notificaciones). No hay diseño de referencia: es una propuesta.

export type TipoAviso = "recordatorio" | "logro" | "mision" | "comunidad" | "racha" | "premio";

export type Aviso = {
  id: string;
  tipo: TipoAviso;
  titulo: string;
  detalle: string;
  /** Cuándo llegó, como se muestra en pantalla */
  cuando: string;
  grupo: "Hoy" | "Ayer" | "Esta semana";
  /** Pantalla a la que lleva al tocarlo */
  href: string;
  /** Llega sin leer */
  nuevo?: boolean;
};

export const GRUPOS = ["Hoy", "Ayer", "Esta semana"] as const;

export const avisos: Aviso[] = [
  {
    id: "a1",
    tipo: "recordatorio",
    titulo: "Recordatorio enviado",
    detalle: "«En 30 min grabas»",
    cuando: "18:30",
    grupo: "Hoy",
    href: "/grabar",
    nuevo: true,
  },
  {
    id: "a2",
    tipo: "logro",
    titulo: "Logro desbloqueado",
    detalle: "Primer video viral · +50 monedas",
    cuando: "hace 2 h",
    grupo: "Hoy",
    href: "/logros",
  },
  {
    id: "a3",
    tipo: "mision",
    titulo: "Misión completada",
    detalle: "Deja 3 guiones listos · +90 XP y +30 monedas",
    cuando: "Ayer",
    grupo: "Ayer",
    href: "/misiones",
  },
  {
    id: "a4",
    tipo: "comunidad",
    titulo: "Matías fijó un reto",
    detalle: "Reto de la semana: gancho visual",
    cuando: "Ayer",
    grupo: "Ayer",
    href: "/comunidad",
  },
  {
    id: "a5",
    tipo: "premio",
    titulo: "Ya te alcanza para un premio",
    detalle: "Revisión de un guion · 800 monedas",
    cuando: "Lunes",
    grupo: "Esta semana",
    href: "/premios",
  },
  {
    id: "a6",
    tipo: "racha",
    titulo: "Racha de 3 semanas",
    detalle: "Completa esta semana para el logro de 4",
    cuando: "Lunes",
    grupo: "Esta semana",
    href: "/misiones",
  },
];
