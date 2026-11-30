import type { MetadataRoute } from "next";

// Datos que el celular usa para instalar la app: nombre, colores e íconos.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Organic Room",
    short_name: "Organic Room",
    description: "Convierte la creación de contenido en un hábito semanal.",
    lang: "es",
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#071233",
    theme_color: "#071233",
    categories: ["health", "productivity", "education"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    // Atajos al mantener presionado el ícono (Android)
    shortcuts: [
      { name: "Guiones", url: "/guiones", icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }] },
      { name: "Grabar", url: "/grabar", icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }] },
      { name: "Mi semana", url: "/mi-semana", icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }] },
    ],
  };
}
