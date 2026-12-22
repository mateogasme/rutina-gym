"use strict";

const vista = document.getElementById("vista");
const zoom = document.getElementById("zoom");

const slug = (dia) => dia.nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const indiceDeHoy = () => (new Date().getDay() + 6) % 7; // 0 = lunes

// Safari en modo privado puede rechazar localStorage: la rutina se tiene que ver igual.
const guardado = {
  leer(clave) {
    try { return localStorage.getItem(clave) ?? ""; } catch { return ""; }
  },
  escribir(clave, valor) {
    try { localStorage.setItem(clave, valor); } catch { /* sin almacenamiento */ }
  },
};

const instalada = navigator.standalone || matchMedia("(display-mode: standalone)").matches;

const foto = (ej, paso) => `
  <span class="foto">
    <img src="fotos/${ej.fotos}_${paso}.jpg" width="450" height="306" alt="${paso === 1 ? "Inicio" : "Final"}: ${ej.nombre}">
    <span aria-hidden="true">${paso}</span>
  </span>`;

// Zonas del mapa: nombre para leer y piezas de CUERPO que se pintan en cada vista.
const ZONAS = {
  pecho: { nombre: "pecho", frente: ["chest"] },
  hombros: { nombre: "hombros", frente: ["deltoids"], espalda: ["deltoids"] },
  hombrosFrente: { nombre: "hombros (adelante)", frente: ["deltoids"] },
  hombrosAtras: { nombre: "hombros (atrás)", espalda: ["deltoids"] },
  biceps: { nombre: "bíceps", frente: ["biceps"] },
  triceps: { nombre: "tríceps", frente: ["triceps"], espalda: ["triceps"] },
  antebrazos: { nombre: "antebrazos", frente: ["forearm"], espalda: ["forearm"] },
  espaldaMedia: { nombre: "espalda media", espalda: ["mid-back", "trapezius"] },
  dorsales: { nombre: "dorsales", espalda: ["lats"] },
  abdomen: { nombre: "abdomen", frente: ["abs"] },
  cuadriceps: { nombre: "cuádriceps", frente: ["quadriceps"] },
  gluteos: { nombre: "glúteos", espalda: ["gluteal"] },
  isquios: { nombre: "isquios", espalda: ["hamstring"] },
  gemelos: { nombre: "gemelos", frente: ["calves"], espalda: ["calves"] },
};
const PIERNAS = ["cuadriceps", "gluteos", "isquios", "gemelos"];

// El cuerpo gris se define una sola vez y cada mapa lo reutiliza con <use>.
document.body.insertAdjacentHTML("beforeend", `
  <svg class="moldes" width="0" height="0" aria-hidden="true"><defs>
    ${Object.entries(CUERPO).map(([vista, piezas]) => `
      <g id="${vista}">${Object.entries(piezas).filter(([k]) => k !== "forearm").map(([, d]) => `<path d="${d}"/>`).join("")}</g>
      <path id="${vista}-antebrazos" d="${piezas.forearm}"/>`).join("")}
    <clipPath id="sin-trapecio-alto"><rect x="0" y="360" width="1448" height="1088"/></clipPath>
  </defs></svg>`);

function mapa(ej) {
  const [principal, tambien] = MUSCULOS[ej.nombre];
  const piernas = PIERNAS.includes(principal[0]);
  const pintar = (vista, zonas, clase) => zonas.flatMap((z) => ZONAS[z][vista] ?? []).map((pieza) =>
    `<path class="${clase}" d="${CUERPO[vista][pieza]}"${pieza === "trapezius" ? ' clip-path="url(#sin-trapecio-alto)"' : ""}/>`).join("");
  return ["frente", "espalda"].map((vista) => {
    const x = vista === "frente" ? 0 : 724;
    const recorte = piernas ? `${x + 212} 590 300 820` : `${x + 110} 120 504 630`;
    return `<svg class="cuerpo${piernas ? " piernas" : ""}" viewBox="${recorte}" aria-hidden="true">
      <use href="#${vista}"/>${piernas ? "" : `<use href="#${vista}-antebrazos"/>`}
      ${pintar(vista, tambien, "tambien")}${pintar(vista, principal, "principal")}</svg>`;
  }).join("");
}

const nombres = (zonas) => zonas.map((z) => ZONAS[z].nombre).join(", ");

function verSemana() {
  const hoy = indiceDeHoy();
  const fila = (dia, i) => {
    const contenido = `
      <span><b>${dia.nombre}</b><small>${dia.titulo ?? "Descanso"}</small></span>
      ${i === hoy ? '<span class="hoy">HOY</span>' : ""}`;
    return dia.ejercicios
      ? `<a class="dia" href="#${slug(dia)}">${contenido}<span class="flecha"></span></a>`
      : `<div class="dia">${contenido}</div>`;
  };

  document.title = "Mi rutina";
  vista.innerHTML = `
    <h1>Mi rutina</h1>
    ${instalada ? "" : `
      <h2>Instalar en el iPhone</h2>
      <div class="tarjeta"><p>En Safari, tocá Compartir y después "Agregar a inicio". Anotá los pesos desde ese ícono: lo que anotes acá en Safari no pasa a la app.</p></div>`}
    <h2>Semana</h2>
    <nav class="tarjeta">${SEMANA.map(fila).join("")}</nav>
    <h2>Reglas</h2>
    <ol class="tarjeta">${REGLAS.map((r, i) => `<li class="regla"><b>${i + 1}</b><span>${r}</span></li>`).join("")}</ol>
    <h2>Cómo leer</h2>
    <div class="tarjeta"><p>"3 × 8-12" significa 3 series de 8 a 12 repeticiones. La foto 1 muestra el inicio. La foto 2 muestra el final. Volvé al inicio con control.</p>
      <p>En el dibujo del cuerpo, el <b class="txt-principal">rojo</b> es lo que más trabaja y el <b class="txt-tambien">naranja claro</b>, lo que también trabaja. Tocalo para agrandarlo.</p></div>
    <h2>Entrenar en casa</h2>
    <div class="tarjeta">
      <p>Activá "En casa" dentro de cada día.</p>
      <p>Hacé solo ejercicios que el profesor ya revisó.</p>
      <p>Ajustá los topes de las mancuernas antes de cada serie.</p>
    </div>`;
}

function verDia(dia) {
  const titulo = `${dia.nombre}: ${dia.titulo}`;
  document.title = titulo;
  vista.innerHTML = `
    <header class="barra"><a class="volver" href="#" aria-label="Volver a la semana"></a><h1>${titulo}</h1></header>
    <div class="tarjeta">
      <label class="interruptor">En casa <input type="checkbox" role="switch" id="en-casa"></label>
      ${dia.nota ? `<p class="nota">${dia.nota}</p>` : ""}
    </div>
    <div id="lista"></div>`;

  const enCasa = document.getElementById("en-casa");
  enCasa.checked = guardado.leer("enCasa") === "si";
  enCasa.addEventListener("change", () => {
    guardado.escribir("enCasa", enCasa.checked ? "si" : "no");
    verEjercicios(dia, enCasa.checked);
  });
  verEjercicios(dia, enCasa.checked);
}

function verEjercicios(dia, enCasa) {
  const ejercicios = enCasa
    ? [...dia.ejercicios.filter((ej) => ej.casa), ...(dia.extraEnCasa ? [dia.extraEnCasa] : [])]
    : dia.ejercicios;

  const lista = document.getElementById("lista");
  lista.innerHTML = ejercicios.map((ej, i) => `
    <section class="tarjeta ejercicio">
      <div class="ficha">
        <div>
          <h2>${i + 1}. ${ej.nombre}</h2>
          <p class="series">${ej.series}</p>
          <p class="como">${ej.como}</p>
          ${ej.casa ? `<span class="casa">EN CASA${ej.casa === true ? "" : `: ${ej.casa}`}</span>` : ""}
        </div>
        <button type="button" class="mapa" aria-label="Qué trabaja ${ej.nombre}: ${nombres(MUSCULOS[ej.nombre].flat())}">${mapa(ej)}</button>
      </div>
      <button type="button" class="fotos" aria-label="Ampliar fotos de ${ej.nombre}">${foto(ej, 1)}${foto(ej, 2)}</button>
      <label class="peso">Peso <input inputmode="decimal" enterkeyhint="done" autocomplete="off" maxlength="8" placeholder="anotar"> <span>kg</span></label>
    </section>`).join("");

  lista.querySelectorAll(".ejercicio").forEach((seccion, i) => {
    const ej = ejercicios[i];
    const clave = `peso.${ej.nombre}`; // por nombre: el mismo ejercicio comparte peso entre días
    const peso = seccion.querySelector("input");
    peso.value = guardado.leer(clave);
    peso.addEventListener("input", () => guardado.escribir(clave, peso.value.trim()));
    peso.addEventListener("keydown", (e) => { if (e.key === "Enter") peso.blur(); });
    seccion.querySelector(".fotos").addEventListener("click", () => ampliar(ej, "fotos"));
    seccion.querySelector(".mapa").addEventListener("click", () => ampliar(ej, "mapa"));
  });
}

function ampliar(ej, que) {
  const [principal, tambien] = MUSCULOS[ej.nombre];
  document.getElementById("zoom-titulo").textContent = ej.nombre;
  document.getElementById("zoom-fotos").innerHTML = que === "fotos" ? foto(ej, 1) + foto(ej, 2) : "";
  document.getElementById("zoom-mapa").innerHTML = que === "mapa" ? `
    <div class="mapa">${mapa(ej)}</div>
    <p class="vistas"><span>Frente</span><span>Atrás</span></p>
    <p><b class="txt-principal">Lo que más trabaja:</b> ${nombres(principal)}</p>
    ${tambien.length ? `<p><b class="txt-tambien">También trabaja:</b> ${nombres(tambien)}</p>` : ""}` : "";
  zoom.showModal();
  zoom.scrollTop = 0;
}
document.getElementById("zoom-cerrar").addEventListener("click", () => zoom.close());

function mostrar() {
  if (zoom.open) zoom.close();
  const dia = SEMANA.find((d) => d.ejercicios && `#${slug(d)}` === location.hash);
  if (dia) verDia(dia); else verSemana();
  scrollTo(0, 0);
}
addEventListener("hashchange", mostrar);

// iOS deja la app abierta en segundo plano: al volver otro día hay que mover la marca de HOY.
let ultimoHoy = indiceDeHoy();
document.addEventListener("visibilitychange", () => {
  if (document.hidden || indiceDeHoy() === ultimoHoy) return;
  ultimoHoy = indiceDeHoy();
  if (!document.getElementById("lista")) verSemana();
});

mostrar();
navigator.serviceWorker?.register("sw.js");
if (instalada) navigator.storage?.persist?.();
