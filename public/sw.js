/* Service worker de Organic Room.
 *
 * Qué hace:
 *  - Guarda lo básico para que la app abra aunque no haya internet.
 *  - Páginas: primero intenta internet (así siempre ves lo último); si no hay, usa la copia guardada.
 *  - Imágenes, íconos y archivos de la app: usa la copia guardada y la actualiza en segundo plano.
 *  - No toca nada de otros sitios (por ejemplo la Comunidad) ni las llamadas a la base de datos.
 *
 * Para forzar que todos descarguen una versión nueva, cambia el número de VERSION.
 */
const VERSION = "v2";
const CACHE_APP = `or-app-${VERSION}`;
const CACHE_PAGINAS = `or-paginas-${VERSION}`;

// Lo mínimo que se guarda al instalar
const PRECARGA = [
  "/offline.html",
  "/fondo-cielo.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_APP)
      .then((cache) => cache.addAll(PRECARGA))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((nombres) =>
        Promise.all(
          nombres
            .filter((n) => n.startsWith("or-") && n !== CACHE_APP && n !== CACHE_PAGINAS)
            .map((n) => caches.delete(n)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function esArchivoDeLaApp(url) {
  return (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/_next/image") ||
    url.pathname.startsWith("/islas/") ||
    url.pathname.startsWith("/icons/") ||
    /\.(?:png|jpg|jpeg|webp|avif|svg|ico|woff2?)$/i.test(url.pathname)
  );
}

// Copia guardada primero; en segundo plano se baja la versión nueva
async function copiaYActualiza(request) {
  const cache = await caches.open(CACHE_APP);
  const guardada = await cache.match(request);
  const red = fetch(request)
    .then((respuesta) => {
      if (respuesta && respuesta.ok) cache.put(request, respuesta.clone());
      return respuesta;
    })
    .catch(() => undefined);
  return guardada || (await red) || Response.error();
}

// Internet primero; si falla, la última copia de esa página o la página «sin conexión»
async function paginaConRespaldo(request) {
  const cache = await caches.open(CACHE_PAGINAS);
  try {
    const respuesta = await fetch(request);
    if (respuesta && respuesta.ok) cache.put(request, respuesta.clone());
    return respuesta;
  } catch {
    const guardada = await cache.match(request);
    if (guardada) return guardada;
    const offline = await caches.match("/offline.html");
    return offline || Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // otros sitios: no se tocan

  if (request.mode === "navigate") {
    event.respondWith(paginaConRespaldo(request));
    return;
  }

  if (esArchivoDeLaApp(url)) {
    event.respondWith(copiaYActualiza(request));
  }
  // Todo lo demás (datos de Next, API, etc.) va directo a internet
});
