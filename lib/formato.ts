/** 1240 → "1.240" (puntos como separador de miles, como en Chile). */
export function miles(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
