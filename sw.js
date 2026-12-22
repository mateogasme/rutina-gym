// Guarda toda la app para usarla sin internet. Al cambiar cualquier archivo, subir VERSION.
const VERSION = "rutina-2";
importScripts(`datos.js?${VERSION}`); // SEMANA; con la versión para no recibir una copia vieja

const EJERCICIOS = SEMANA.flatMap((d) => [...(d.ejercicios ?? []), ...(d.extraEnCasa ? [d.extraEnCasa] : [])]);
const FOTOS = [...new Set(EJERCICIOS.flatMap((e) => [1, 2].map((p) => `fotos/${e.fotos}_${p}.jpg`)))];
const ARCHIVOS = ["./", "estilo.css", "datos.js", "app.js", "manifest.webmanifest", "iconos/180.png", "iconos/192.png", ...FOTOS];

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

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const clave = e.request.mode === "navigate" ? "./" : e.request;
  e.respondWith(caches.match(clave, { ignoreSearch: true }).then((r) => r ?? fetch(e.request)));
});
