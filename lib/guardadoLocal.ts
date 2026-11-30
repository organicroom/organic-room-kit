// Guardado temporal en el navegador, mientras no conectamos Supabase.
// Si el navegador no deja guardar (modo privado, sin espacio), simplemente no se guarda.

export function leerLocal<T>(clave: string): T | null {
  try {
    const raw = localStorage.getItem(clave);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function escribirLocal(clave: string, valor: unknown) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    // no pasa nada
  }
}
