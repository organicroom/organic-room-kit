// Formatos de fecha en español usados en la app.

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"];
const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

/** "2026-11-24" → "24 nov" */
export function fechaCorta(iso: string) {
  const [, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${d} ${MESES[m - 1]}`;
}

/** "2026-11-26T19:00" → "Miércoles 26 · 19:00" */
export function diaYHora(isoLocal: string) {
  const [fecha, hora = ""] = isoLocal.split("T");
  const [a, m, d] = fecha.split("-").map(Number);
  const dia = DIAS[new Date(a, m - 1, d).getDay()];
  return `${dia} ${d}${hora ? ` · ${hora.slice(0, 5)}` : ""}`;
}
