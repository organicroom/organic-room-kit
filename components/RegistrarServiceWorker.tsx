"use client";

import { useEffect } from "react";

/** Activa el servicio que permite usar la app sin conexión. Solo en la app publicada, no mientras programamos. */
export default function RegistrarServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => {
      // Si el navegador no lo permite, la app funciona igual (solo sin modo sin conexión).
    });
  }, []);

  return null;
}
