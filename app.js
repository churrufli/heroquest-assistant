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

// Pantalla de inicio: botón grande para jugar y, debajo, las reglas.
function inicio() {
  const guias = DATOS.guias.map(g =>
    `<a class="tarjeta ${g.quien}" href="#guia/${g.id}/1">${t(g.titulo)}</a>`).join("");
  return `
    <a class="tarjeta jugar" href="#partida">▶ ${P ? "Continuar partida" : "Jugar partida"}</a>
    <a class="tarjeta zargon" href="#misiones">Misiones (solo Zargon)</a>
    <h2>Reglas paso a paso</h2>
    <div class="rejilla">${guias}</div>
    <h2>Consultas rápidas</h2>
    <div class="rejilla">
      <a class="tarjeta" href="#tabla/heroes">Héroes</a>
      <a class="tarjeta" href="#tabla/monstruos">Monstruos</a>
      <a class="tarjeta" href="#tabla/hechizos">Hechizos</a>
      <a class="tarjeta" href="#tabla/equipo">Armería</a>
      <a class="tarjeta" href="#tabla/artefactos">Artefactos</a>
      <a class="tarjeta" href="#tabla/tesoro">Cartas de Tesoro</a>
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
const TABLAS = { heroes: "Héroes", monstruos: "Monstruos", hechizos: "Hechizos", equipo: "Armería", artefactos: "Artefactos", tesoro: "Cartas de Tesoro", glosario: "Glosario" };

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

/*
 * MISIONES (solo Zargon): lista y ficha de cada Misión.
 */
function misiones() {
  return `
    <h1 class="zargon">Misiones</h1>
    <p class="recordatorio">Solo para Zargon: aquí están los secretos de cada Misión.</p>
    <div class="lista">${DATOS.misiones.map(m =>
      `<a class="tarjeta zargon" href="#mision/${m.numero}">${m.numero}. ${t(m.titulo)}</a>`).join("")}
    </div>`;
}

function mision(n) {
  const m = DATOS.misiones.find(x => x.numero === Number(n));
  if (!m) return misiones();
  const personajes = (m.personajes || []).map(c => `
    <div class="ficha"><p><b>${t(c.nombre)}</b></p>
      <p>Movimiento ${t(c.movimiento)} · Ataque ${t(c.ataque)} · Defensa ${t(c.defensa)} · Cuerpo ${t(c.cuerpo)} · Mente ${t(c.mente)}</p></div>`).join("");
  return `
    <p class="progreso">Misión ${m.numero} · Libro de Misiones, pág. ${t(m.pagina)}</p>
    <h1 class="zargon">${t(m.titulo)}</h1>
    <div class="rol heroe"><b>Objetivo (lee el Texto del Pergamino en voz alta):</b> ${t(m.objetivo)}</div>
    <div class="rol zargon"><b>Monstruo Errante:</b> ${t(m.errante)}</div>
    <h2>Notas de la Misión</h2>
    <ul class="notas">${m.notas.map(x => `<li>${t(x)}</li>`).join("")}</ul>
    ${personajes ? `<h2>Personajes especiales</h2>${personajes}` : ""}
    ${typeof PIEZAS !== "undefined" && PIEZAS[m.numero] ? `
    <h2>Qué sacar de la caja</h2>
    ${preparacion(m.numero)}
    <p class="recordatorio">Son los totales de la Misión: si no tienes tantas figuras, reutiliza las de Monstruos ya eliminados.</p>` : ""}
    <p class="recordatorio">Usa el Mapa del Libro de Misiones para colocar Monstruos, Muebles, Trampas y Puertas. Al empezar, pon solo la Escalera y los Héroes; cada Habitación o Pasillo se monta cuando un Héroe lo ve, y Trampas y Puertas Secretas solo cuando las encuentran o las pisan.</p>
    <a class="boton" href="#misiones">← Todas las Misiones</a>`;
}

/*
 * ACOMPAÑANTE DE PARTIDA
 * P guarda la partida en curso: quién juega, a quién le toca, la ronda
 * y lo que ya se ha marcado en este turno. Se guarda en el navegador
 * para no perderla si se recarga la página.
 */
let P = cargar();

function cargar() {
  try { return JSON.parse(localStorage.getItem("partida")); } catch { return null; }
}
function guardar() {
  try { localStorage.setItem("partida", JSON.stringify(P)); } catch { /* sin almacenamiento: no pasa nada */ }
}

// Pantalla para elegir qué Héroes juegan.
function preparar() {
  const casillas = DATOS.partida.heroes.map(h =>
    `<label class="opcion"><input type="checkbox" name="heroe" value="${t(h)}" checked> ${t(h)}</label>`).join("");
  return `
    <h1>Nueva partida</h1>
    <p>Marca los Héroes que juegan. El orden de turno es este, y Zargon juega el último.</p>
    <form id="preparar">${casillas}
      <label class="buscador">Misión (opcional)
        <select name="mision"><option value="">Sin elegir</option>${DATOS.misiones.map(m =>
          `<option value="${m.numero}">${m.numero}. ${t(m.titulo)}</option>`).join("")}</select>
      </label>
      <button class="boton principal grande">Empezar la Misión</button>
    </form>
    <p><a href="#guia/preparacion/1">¿Primera vez? Mira cómo preparar la partida</a></p>`;
}

// Pantalla del turno actual con su lista para marcar.
function turno() {
  if (!P) return preparar();
  const quien = P.jugadores[P.turno];
  const esZargon = quien === "Zargon";
  const pasos = esZargon ? DATOS.partida.turnoZargon : DATOS.partida.turnoHeroe;
  const lista = pasos.map((texto, i) => `
    <label class="opcion ${P.hechos[i] ? "hecho" : ""}">
      <input type="checkbox" data-paso="${i}" ${P.hechos[i] ? "checked" : ""}> ${t(texto)}
    </label>`).join("");

  // Para un Héroe: botones de las seis acciones y la ayuda de la elegida.
  let acciones = "";
  if (!esZargon) {
    const lista6 = DATOS.guias.find(g => g.id === "acciones").pasos;
    const elegida = lista6[P.accion];
    acciones = `
      <div class="acciones">${lista6.map((a, i) =>
        `<button class="boton ${P.accion === i ? "principal" : ""}" data-accion="${i}">${t(a.titulo)}</button>`).join("")}
      </div>
      ${elegida ? `<div class="ayuda">
        <div class="rol heroe"><b>Cómo se hace:</b> ${t(elegida.texto)}</div>
        ${elegida.zargon ? `<div class="rol zargon"><b>Zargon:</b> ${t(elegida.zargon)}</div>` : ""}
        <p class="pagina">Libro de Reglas, pág. ${t(elegida.pagina)}</p></div>` : ""}`;
  }

  const siguiente = P.jugadores[(P.turno + 1) % P.jugadores.length];
  // Misión en juego: los Héroes ven el título; Zargon, además, el Errante y sus notas.
  const m = DATOS.misiones.find(x => x.numero === P.mision);
  const infoMision = !m ? "" : esZargon
    ? `<p class="rol zargon">Misión ${m.numero}: ${t(m.titulo)} · Monstruo Errante: ${t(m.errante)} · <a href="#mision/${m.numero}">Notas de la Misión</a></p>`
    : `<p class="progreso">Misión ${m.numero}: ${t(m.titulo)}</p>`;
  return `
    <p class="progreso">Ronda ${P.ronda}</p>
    <h1 class="${esZargon ? "zargon" : "heroe"}">Le toca a: ${t(quien)}</h1>
    ${infoMision}
    <div class="lista-turno">${lista}</div>
    ${acciones}
    <p class="recordatorio">${t(esZargon ? DATOS.partida.recordatorioZargon : DATOS.partida.recordatorioHeroe)}</p>
    <button class="boton principal grande" data-hacer="siguiente">Terminar turno → ${t(siguiente)}</button>
    <nav class="pasos">
      ${esZargon ? "" : `<button class="boton" data-hacer="muerto">${t(quien)} ha muerto</button>`}
      <a class="boton" href="#guia/fin-mision/1" data-hacer="fin">Fin de la Misión</a>
    </nav>`;
}

// Botones y casillas de la partida.
pantalla.addEventListener("click", e => {
  const b = e.target.closest("[data-accion], [data-hacer]");
  if (!b || !P) return;
  if (b.dataset.accion) {
    P.accion = Number(b.dataset.accion);
    P.hechos[1] = true; // elegir una acción la marca como hecha
  } else if (b.dataset.hacer === "siguiente") {
    P.turno = (P.turno + 1) % P.jugadores.length;
    if (P.turno === 0) P.ronda++;
    P.hechos = {}; P.accion = null;
  } else if (b.dataset.hacer === "muerto") {
    if (!confirmar("¿Quitar a este Héroe del resto de la Misión?")) return;
    P.jugadores.splice(P.turno, 1);
    if (P.turno >= P.jugadores.length) { P.turno = 0; P.ronda++; }
    P.hechos = {}; P.accion = null;
  } else if (b.dataset.hacer === "fin") {
    P = null; guardar();
    return; // el enlace lleva a la guía de final de la Misión
  }
  guardar(); pantalla.innerHTML = turno(); // sin saltar arriba
});

pantalla.addEventListener("change", e => {
  if (!P || !e.target.dataset.paso) return;
  P.hechos[e.target.dataset.paso] = e.target.checked;
  guardar(); pantalla.innerHTML = turno(); // sin saltar arriba
});

pantalla.addEventListener("submit", e => {
  if (e.target.id !== "preparar") return;
  e.preventDefault();
  const heroes = [...e.target.querySelectorAll("input[name=heroe]:checked")].map(i => i.value);
  if (!heroes.length) return;
  const mision = Number(e.target.elements.mision.value) || null;
  P = { jugadores: [...heroes, "Zargon"], turno: 0, ronda: 1, hechos: {}, accion: null, mision };
  guardar(); mostrar();
});

// Pregunta de confirmación sin ventanas emergentes del navegador: se pulsa dos veces.
let pendiente = null;
function confirmar(texto) {
  if (pendiente === texto) { pendiente = null; return true; }
  pendiente = texto;
  const aviso = document.createElement("p");
  aviso.className = "recordatorio"; aviso.textContent = texto + " Pulsa otra vez para confirmar.";
  pantalla.querySelector(".pasos").before(aviso);
  return false;
}

/*
 * PIEZAS DE CADA MISIÓN (solo Zargon)
 * Lista lo que hay que sacar de la caja, con los datos de piezas.js.
 */
function preparacion(n) {
  const p = PIEZAS[n];
  const lista = l => (l && l.length) ? l.map(x => `<li>${t(x)}</li>`).join("") : "<li>Ninguno</li>";
  return `
    <div class="rejilla prep">
      <div class="ficha"><p><b>Monstruos</b></p><ul>${lista(p.monstruos)}</ul>
        ${p.conNombre ? `<p class="pagina">Con nombre en el Mapa: ${t(p.conNombre)}.</p>` : ""}</div>
      <div class="ficha"><p><b>Muebles</b></p><ul>${lista(p.muebles)}</ul></div>
      <div class="ficha"><p><b>Puertas y fichas</b></p><ul>${lista(p.fichas)}</ul></div>
    </div>`;
}

// Elige la pantalla según la dirección y la dibuja.
function mostrar() {
  const [seccion, a, b] = location.hash.slice(1).split("/");
  if (seccion === "guia") pantalla.innerHTML = guia(a, b);
  else if (seccion === "tabla") pantalla.innerHTML = tabla(a);
  else if (seccion === "partida") pantalla.innerHTML = turno();
  else if (seccion === "misiones") pantalla.innerHTML = misiones();
  else if (seccion === "mision") pantalla.innerHTML = mision(a);
  else pantalla.innerHTML = inicio();
  pantalla.focus(); // para lectores de pantalla y teclado
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", mostrar);
mostrar();

