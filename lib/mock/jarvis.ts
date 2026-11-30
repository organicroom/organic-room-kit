// Datos de ejemplo de Jarvis (coach de IA). Todavía no hay IA conectada:
// las respuestas son guiones de demostración.

export type Mensaje =
  | { id: number; tipo: "audio"; duracion: string; pie: string }
  | { id: number; tipo: "texto"; texto: string }
  | { id: number; tipo: "coach"; texto: string; opciones?: string[] }
  | { id: number; tipo: "accion"; accion: Accion; deshecha: boolean };

export type Accion =
  | { variante: "grabado"; titulo: string; item: string; monedas: number; xp: number }
  | { variante: "idea"; titulo: string; etiqueta: string; item: string };

/** Un mensaje todavía sin número de identificación. */
type SinId<T> = T extends unknown ? Omit<T, "id"> : never;

export const atajos = ["Dame 5 ganchos", "Revisa mi guion", "Ideas de la semana"] as const;

/** Conversación que ya está en la hoja al abrirla (como en el diseño). */
export const historialInicial: SinId<Mensaje>[] = [
  { tipo: "audio", duracion: "0:18", pie: "Audio transcrito" },
  {
    tipo: "coach",
    texto: "Buena idea. El segundo mito es el más fuerte, abre con él. Te dejo 3 ganchos:",
    opciones: [
      "«Reposo absoluto no cura tu espalda»",
      "«Ese crujido no es tu columna saliéndose»",
      "«El 80% de los dolores lumbares…»",
    ],
  },
];

/** Órdenes de voz de demostración: cada vez que hablas se usa la siguiente. */
export const ordenesDeVoz: { transcripcion: string; accion: Accion }[] = [
  {
    transcripcion: "«Acabo de grabar el yapping de la rutina, muévelo a grabado»",
    accion: {
      variante: "grabado",
      titulo: "Listo, lo moví a Grabado",
      item: "Mi rutina de 5 min para la espalda",
      monedas: 10,
      xp: 30,
    },
  },
  {
    transcripcion: "«Créame una idea: por qué te duele el cuello cuando trabajas en el notebook, formato POV»",
    accion: {
      variante: "idea",
      titulo: "Creé la idea en Guiones",
      etiqueta: "Yapping",
      item: "Por qué te duele el cuello en el notebook",
    },
  },
];

type Respuesta = { texto: string; opciones?: string[] };

/** Respuesta de demostración a un texto o a un atajo. */
export function responder(texto: string, contexto: string | null): Respuesta {
  const t = texto.toLowerCase();

  if (t.includes("gancho")) {
    return {
      texto: "Aquí van 5 ganchos para abrir tu próximo video:",
      opciones: [
        "«Esto es lo que nadie te dice de tu espalda»",
        "«Si trabajas sentado, mira esto antes de seguir»",
        "«3 mitos que te mantienen con dolor»",
        "«Deja de hacer este estiramiento»",
        "«Tu cuello no duele por la edad»",
      ],
    };
  }
  if (t.includes("guion")) {
    return {
      texto: contexto
        ? `Revisé «${contexto}». El gancho es fuerte; te sugiero acortar el cierre y terminar con una sola llamada a la acción.`
        : "Abre uno de tus guiones y lo reviso contigo: te digo qué cortar y cómo mejorar el gancho.",
    };
  }
  if (t.includes("idea")) {
    return {
      texto: "Tres ideas para esta semana:",
      opciones: [
        "Por qué te duele el cuello cuando trabajas en el notebook",
        "El error al subir escaleras que daña tu rodilla",
        "Rutina de 5 minutos antes de dormir",
      ],
    };
  }
  return {
    texto:
      "Todavía estoy en modo demostración: cuando me conecten a la IA podré responderte esto. Mientras tanto, prueba los atajos de abajo.",
  };
}
