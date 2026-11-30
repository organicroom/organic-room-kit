// Datos de ejemplo de la Matriz de ángulos: público × objetivo → temas para grabar.

export const PUBLICOS = ["Oficinista", "Deportista", "Adulto mayor"] as const;
export const OBJETIVOS = ["Quitar el dolor", "Volver a lo que ama", "Que no empeore"] as const;

export type Publico = (typeof PUBLICOS)[number];
export type Objetivo = (typeof OBJETIVOS)[number];

export type Temas = {
  problemas: string[];
  creencias: string[];
  deseos: string[];
};

export const clave = (p: Publico, o: Objetivo) => `${p}|${o}`;

export const temas: Record<string, Temas> = {
  [clave("Oficinista", "Quitar el dolor")]: {
    problemas: ["Dolor de espalda después de 8 horas sentado", "Cuello rígido al final del día"],
    creencias: ["«Necesito reposo absoluto»", "«Es normal a mi edad»"],
    deseos: ["Terminar la jornada sin dolor"],
  },
  [clave("Oficinista", "Volver a lo que ama")]: {
    problemas: ["Dejé de jugar con mis hijos por la espalda"],
    creencias: ["«Ya no puedo hacer deporte»"],
    deseos: ["Volver a entrenar sin miedo"],
  },
  [clave("Oficinista", "Que no empeore")]: {
    problemas: ["Miedo a que el dolor vuelva", "Pausas activas que nunca hago"],
    creencias: ["«Con una buena silla basta»", "«Si no duele, no necesito cuidarme»"],
    deseos: ["Una rutina corta que sí pueda cumplir"],
  },
  [clave("Deportista", "Quitar el dolor")]: {
    problemas: ["Dolor de rodilla al correr"],
    creencias: ["«Hay que entrenar con dolor»"],
    deseos: [],
  },
  [clave("Deportista", "Volver a lo que ama")]: {
    problemas: ["Una lesión me sacó de la cancha", "Miedo a volver a lesionarme"],
    creencias: ["«Ya no voy a rendir igual»"],
    deseos: ["Volver a competir"],
  },
  [clave("Deportista", "Que no empeore")]: {
    problemas: ["Sobrecarga en plena temporada"],
    creencias: ["«Descansar es perder forma»"],
    deseos: ["Una temporada sin lesiones"],
  },
  [clave("Adulto mayor", "Quitar el dolor")]: {
    problemas: ["Dolor de rodillas al caminar"],
    creencias: ["«Estoy muy mayor para mejorar»"],
    deseos: ["Caminar sin dolor por la plaza"],
  },
  [clave("Adulto mayor", "Volver a lo que ama")]: {
    problemas: ["Ya no puedo jugar con mis nietos"],
    creencias: [],
    deseos: ["Cargar a mis nietos sin miedo"],
  },
  [clave("Adulto mayor", "Que no empeore")]: {
    problemas: ["Miedo a caerme", "Pérdida de fuerza en las piernas"],
    creencias: ["«Hay que moverse lo menos posible»"],
    deseos: ["Mantenerme independiente"],
  },
};

export function contarTemas(t: Temas) {
  return t.problemas.length + t.creencias.length + t.deseos.length;
}
