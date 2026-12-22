// Guarda toda la app para usarla sin internet. Al cambiar cualquier archivo, subir VERSION.
const VERSION = "rutina-5";
importScripts(`datos.js?${VERSION}`); // SEMANA; con la versión para no recibir una copia vieja

const EJERCICIOS = SEMANA.flatMap((d) => [...(d.ejercicios ?? []), ...(d.extraEnCasa ? [d.extraEnCasa] : [])]);
const FOTOS = [...new Set(EJERCICIOS.flatMap((e) => [1, 2].map((p) => `fotos/${e.fotos}_${p}.jpg`)))];
const ARCHIVOS = ["./", "estilo.css", "cuerpo.js", "datos.js", "app.js", "manifest.webmanifest", "iconos/180.png", "iconos/192.png", ...FOTOS];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS.map((a) => new Request(a, { cache: "reload" })))));
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const viejas = (await caches.keys()).filter((k) => k.startsWith("rutina-") && k !== VERSION);
    await Promise.all(viejas.map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Responde con lo guardado. Las fotos no cambian; el resto además se renueva en segundo plano y se ve
// en la próxima apertura. Sin eso, si GitHub Pages entrega un archivo viejo durante la instalación
// (pasa en los segundos posteriores a publicar), la app se quedaría con ese archivo.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = e.request.mode === "navigate" ? new URL("./", self.location).href : e.request.url;
  const fija = /\/(fotos|iconos)\//.test(url);

  const guardada = caches.open(VERSION).then((c) => c.match(url, { ignoreSearch: true }));
  const nueva = guardada.then(async (g) => {
    if (g && fija) return g;
    const r = await fetch(url, { cache: "no-cache" });
    if (r.ok) await (await caches.open(VERSION)).put(url, r.clone());
    return r;
  });
  e.waitUntil(nueva.catch(() => {}));
  e.respondWith(guardada.then((g) => g ?? nueva));
});
