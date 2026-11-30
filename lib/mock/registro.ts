// Datos de ejemplo del registro: profesiones, colores y logos del letrero.

export type IdIcono = "persona" | "manzana" | "cerebro" | "gota" | "diente" | "oreja" | "columna" | "mano" | "mas";

export type Profesion = { id: string; nombre: string; icono: IdIcono };

export const profesiones: Profesion[] = [
  { id: "kinesiologia", nombre: "Kinesiología", icono: "persona" },
  { id: "nutricion", nombre: "Nutrición", icono: "manzana" },
  { id: "psicologia", nombre: "Psicología", icono: "cerebro" },
  { id: "medicina-estetica", nombre: "Medicina estética", icono: "gota" },
  { id: "odontologia", nombre: "Odontología", icono: "diente" },
  { id: "fonoaudiologia", nombre: "Fonoaudiología", icono: "oreja" },
  { id: "quiropraxia", nombre: "Quiropraxia", icono: "columna" },
  { id: "terapia-ocupacional", nombre: "Terapia ocupacional", icono: "mano" },
  { id: "otra", nombre: "Otra", icono: "mas" },
];

export const profesionInicial = "kinesiologia";

export const colores = [
  { id: "menta", nombre: "Menta", hex: "#2EC4A0" },
  { id: "celeste", nombre: "Celeste", hex: "#3DB5E6" },
  { id: "lavanda", nombre: "Lavanda", hex: "#B58CFF" },
  { id: "rosa", nombre: "Rosa", hex: "#FF8FB8" },
  { id: "ambar", nombre: "Ámbar", hex: "#FFC857" },
  { id: "azul", nombre: "Azul", hex: "#5B9BFF" },
] as const;

export type IdColor = (typeof colores)[number]["id"];

/** Logos que se pueden poner en el letrero de la consulta. */
export const logosLetrero: IdIcono[] = ["persona", "columna", "mano", "mas"];

export const personalizacionInicial = {
  instagram: "@kine.camila",
  color: "menta" as IdColor,
  logo: "persona" as IdIcono,
};

/** Total de pasos del registro. */
export const TOTAL_PASOS = 4;
