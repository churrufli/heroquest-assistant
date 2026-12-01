/*
 * LÓGICA DEL ASISTENTE
 * Cada pantalla tiene una dirección tras el "#" (por ejemplo #guia/turno-heroe/2).
 * Así funcionan los botones "atrás" del navegador y se pueden guardar enlaces.
 */

const pantalla = document.getElementById("pantalla");
const FALTA = "consultar manual";

// Escapa el texto para mostrarlo seguro y resalta los huecos sin rellenar.
function t(valor) {
  const texto = String(valor ?? FALTA)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  return texto === FALTA ? `<span class="falta">${FALTA}</span>` : texto;
}

// Pantalla de inicio: una tarjeta por guía y botones de consulta.
function inicio() {
  const guias = DATOS.guias.map(g =>
    `<a class="tarjeta ${g.quien}" href="#guia/${g.id}/1">${t(g.titulo)}</a>`).join("");
  return `
    <h1>¿Qué toca ahora?</h1>
    <div class="rejilla">${guias}</div>
    <h2>Consultas rápidas</h2>
    <div class="rejilla">
      <a class="tarjeta" href="#tabla/heroes">Héroes</a>
      <a class="tarjeta" href="#tabla/monstruos">Monstruos</a>
      <a class="tarjeta" href="#tabla/hechizos">Hechizos</a>
      <a class="tarjeta" href="#tabla/glosario">Glosario</a>
    </div>`;
}

// Guía: muestra un paso cada vez con Anterior / Siguiente.
function guia(id, n) {
  const g = DATOS.guias.find(x => x.id === id);
  if (!g) return inicio();
  const total = g.pasos.length;
  n = Math.min(Math.max(1, Number(n) || 1), total);
  const p = g.pasos[n - 1];
  const anterior = n > 1 ? `<a class="boton" href="#guia/${id}/${n - 1}">← Anterior</a>` : `<span></span>`;
  const siguiente = n < total
    ? `<a class="boton principal" href="#guia/${id}/${n + 1}">Siguiente paso →</a>`
    : `<a class="boton principal" href="#inicio">Terminado ✓</a>`;
  // Qué hacen los Héroes y qué hace Zargon; en las guías de Zargon, él va primero.
  const heroes = `<div class="rol heroe"><b>Héroes:</b> ${t(p.texto)}</div>`;
  const zargon = p.zargon ? `<div class="rol zargon"><b>Zargon:</b> ${t(p.zargon)}</div>` : "";
  // "ir" lleva a otra guía o a una tabla de consulta.
  const ir = !p.ir ? "" : DATOS.guias.some(x => x.id === p.ir)
    ? `<a class="boton" href="#guia/${p.ir}/1">Ver: ${t(DATOS.guias.find(x => x.id === p.ir).titulo)}</a>`
    : `<a class="boton" href="#tabla/${p.ir}">Ver: ${TABLAS[p.ir] || p.ir}</a>`;
  return `
    <h1 class="${g.quien}">${t(g.titulo)}</h1>
    <p class="progreso">Paso ${n} de ${total}</p>
    <article class="paso">
      <h2>${t(p.titulo)}</h2>
      ${g.quien === "zargon" ? zargon + heroes : heroes + zargon}
      <p class="pagina">Libro de Reglas, pág. ${t(p.pagina)}</p>
      ${ir}
    </article>
    <nav class="pasos">${anterior}${siguiente}</nav>`;
}

// Tablas de consulta con buscador. Las columnas salen de los propios datos.
const TABLAS = { heroes: "Héroes", monstruos: "Monstruos", hechizos: "Hechizos", glosario: "Glosario" };

function tabla(nombre) {
  const filas = DATOS[nombre];
  if (!filas) return inicio();
  const columnas = [...new Set(filas.flatMap(Object.keys))]; // todos los campos usados
  return `
    <h1>${TABLAS[nombre]}</h1>
    <label class="buscador">Buscar
      <input type="search" id="filtro" placeholder="Escribe para filtrar…">
    </label>
    <div class="lista">
      ${filas.map(f => `
        <div class="ficha" data-texto="${t(Object.values(f).join(" ").toLowerCase())}">
          ${columnas.filter(c => c in f).map(c => `<p><b>${c}:</b> ${t(f[c])}</p>`).join("")}
        </div>`).join("")}
    </div>`;
}

// Filtra las fichas mientras se escribe en el buscador.
pantalla.addEventListener("input", e => {
  if (e.target.id !== "filtro") return;
  const q = e.target.value.toLowerCase().trim();
  pantalla.querySelectorAll(".ficha").forEach(f => {
    f.hidden = !f.dataset.texto.includes(q);
  });
});

// Elige la pantalla según la dirección y la dibuja.
function mostrar() {
  const [seccion, a, b] = location.hash.slice(1).split("/");
  if (seccion === "guia") pantalla.innerHTML = guia(a, b);
  else if (seccion === "tabla") pantalla.innerHTML = tabla(a);
  else pantalla.innerHTML = inicio();
  pantalla.focus(); // para lectores de pantalla y teclado
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", mostrar);
mostrar();
