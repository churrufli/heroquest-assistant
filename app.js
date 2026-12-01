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
    ${typeof MAPAS !== "undefined" && MAPAS[m.numero] ? `
    <h2>Qué sacar de la caja</h2>
    ${preparacion(m.numero)}
    <h2>Mapa de la Misión</h2>
    <p class="recordatorio">Las cantidades son el total del Mapa: si no tienes tantas figuras, reutiliza las de Monstruos ya eliminados. Al empezar, pon solo la Escalera y los Héroes. Coloca cada Habitación o Pasillo (Monstruos, Muebles, Puertas y Casillas Bloqueadas) cuando un Héroe lo vea. Trampas y Puertas Secretas, solo cuando las encuentren o las pisen.</p>
    <div class="mapa-caja">${dibujarMapa(m.numero)}</div>
    ${LEYENDA_MAPA}
    <p class="pagina">Esquema propio hecho a partir del Mapa del Libro de Misiones (pág. ${t(m.pagina)}). Si algo no cuadra, manda el libro.</p>` : `
    <p class="recordatorio">Usa siempre el Mapa del Libro de Misiones para colocar Monstruos, Trampas y Puertas.</p>`}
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
 * MAPA Y PREPARACIÓN DE CADA MISIÓN (solo Zargon)
 * Dibuja un esquema propio del tablero con los datos de mapas.js
 * y cuenta las piezas que hay que sacar de la caja.
 */

// Habitaciones del tablero: [x1, y1, x2, y2] (la de abajo a la derecha tiene forma de L).
const HABITACIONES = [
  [1,1,4,3], [5,1,8,3], [9,1,11,5], [1,4,4,8], [5,4,8,8],
  [14,1,16,5], [17,1,20,4], [21,1,24,4], [17,5,20,8], [21,5,24,8],
  [10,7,15,11],
  [1,10,4,13], [5,10,6,12], [7,10,8,12], [1,14,4,17], [5,13,8,17], [9,13,11,17],
  [14,13,17,17], [17,10,20,12, 18,13,20,13], [21,10,24,13], [18,14,20,17], [21,14,24,17]
];

const MONSTRUOS_MAPA = {
  goblin:      { nombre: "Goblin",              sigla: "Go", color: "#4f8a2b" },
  orco:        { nombre: "Orco",                sigla: "Or", color: "#2f5d1c" },
  abominacion: { nombre: "Abominación",         sigla: "Ab", color: "#1f6f78" },
  esqueleto:   { nombre: "Esqueleto",           sigla: "Es", color: "#6b6b6b" },
  zombi:       { nombre: "Zombi",               sigla: "Zo", color: "#7a6a2f" },
  momia:       { nombre: "Momia",               sigla: "Mo", color: "#9a7b4f" },
  guerrero:    { nombre: "Guerrero del Terror", sigla: "GT", color: "#222222" },
  gargola:     { nombre: "Gárgola",             sigla: "Ga", color: "#5b3a7a" }
};

const MUEBLES_MAPA = {
  mesa:       { nombre: "Mesa",               sigla: "Mesa" },
  trono:      { nombre: "Trono",              sigla: "Tr" },
  alquimista: { nombre: "Banco de Alquimista", plural: "Bancos de Alquimista", sigla: "Alq" },
  hechicero:  { nombre: "Mesa de Hechicero", plural: "Mesas de Hechicero", sigla: "Hech" },
  tumba:      { nombre: "Tumba",              sigla: "Tumba" },
  libreria:   { nombre: "Librería",           sigla: "Lib" },
  armario:    { nombre: "Armario",            sigla: "Arm" },
  potro:      { nombre: "Potro de Tortura", plural: "Potros de Tortura", sigla: "Potro" },
  chimenea:   { nombre: "Chimenea",           sigla: "Chim" },
  armas:      { nombre: "Estante de Armas", plural: "Estantes de Armas", sigla: "Armas" },
  cofre:      { nombre: "Cofre",              sigla: "Co" },
  cofretrampa:{ nombre: "Cofre con Trampa", plural: "Cofres con Trampa", sigla: "Co" }
};

// "puerta 5,2,O; mesa 6,5,3,2" -> [{tipo:"puerta", extra:"", n:[5,2], lado:"O"}, ...]
function leerCosas(texto) {
  return (texto || "").split(";").map(s => s.trim()).filter(Boolean).map(s => {
    const partes = s.split(/\s+/);
    const coord = partes.pop().split(",");
    return {
      tipo: partes[0],
      extra: (partes[1] || "").replace(/_/g, " "),
      n: coord.filter(c => /^\d+$/.test(c)).map(Number),
      lado: coord.find(c => /^[NSEO]$/.test(c))
    };
  });
}

function habitacionDe(x, y) {
  return HABITACIONES.findIndex(h => {
    for (let i = 0; i < h.length; i += 4)
      if (x >= h[i] && x <= h[i + 2] && y >= h[i + 1] && y <= h[i + 3]) return true;
    return false;
  });
}

function dibujarMapa(n) {
  const m = MAPAS[n];
  if (!m) return "";
  const L = 30, W = 26, H = 19;
  const cosas = leerCosas(m.cosas), monstruos = leerCosas(m.monstruos);
  const dentro = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  const roca = (x, y) => !dentro(x, y) || m.roca[y][x] === "#";
  let s = "";

  // Suelo: roca, pasillo o habitación
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const clase = roca(x, y) ? "m-roca" : habitacionDe(x, y) < 0 ? "m-pasillo" : "m-suelo";
      s += `<rect class="${clase}" x="${x * L}" y="${y * L}" width="${L}" height="${L}"/>`;
    }

  // Paredes: entre Casillas de habitaciones distintas, o entre suelo y roca
  let paredes = "";
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const a = habitacionDe(x, y);
      if (x + 1 < W && (a !== habitacionDe(x + 1, y) || roca(x, y) !== roca(x + 1, y)) && !(roca(x, y) && roca(x + 1, y)))
        paredes += `M${(x + 1) * L} ${y * L}v${L}`;
      if (y + 1 < H && (a !== habitacionDe(x, y + 1) || roca(x, y) !== roca(x, y + 1)) && !(roca(x, y) && roca(x, y + 1)))
        paredes += `M${x * L} ${(y + 1) * L}h${L}`;
    }
  s += `<path class="m-pared" d="${paredes}"/>`;
  s += `<rect class="m-borde" x="0" y="0" width="${W * L}" height="${H * L}"/>`;

  const texto = (x, y, txt, clase, tam) =>
    `<text class="${clase}" x="${x}" y="${y}" font-size="${tam}">${t(txt)}</text>`;

  for (const c of cosas) {
    const [x, y, w = 1, h = 1] = c.n, X = x * L, Y = y * L;
    if (c.tipo === "puerta" || c.tipo === "secreta") {
      const vertical = c.lado === "O" || c.lado === "E";
      const px = c.lado === "E" ? X + L : X, py = c.lado === "S" ? Y + L : Y;
      const clase = c.tipo === "puerta" ? "m-puerta" : "m-secreta";
      s += vertical
        ? `<rect class="${clase}" x="${px - 4}" y="${py + 5}" width="8" height="${L - 10}"/>`
        : `<rect class="${clase}" x="${px + 5}" y="${py - 4}" width="${L - 10}" height="8"/>`;
      if (c.tipo === "secreta") s += texto(vertical ? px : px + L / 2, vertical ? py + L / 2 + 4 : py + 4, "S", "m-letra-blanca", 10);
    } else if (c.tipo === "bloq") {
      s += `<rect class="m-bloq" x="${X + 2}" y="${Y + 2}" width="${L - 4}" height="${L - 4}"/>`
        + `<path class="m-cruz" d="M${X + 6} ${Y + 6}L${X + L - 6} ${Y + L - 6}M${X + L - 6} ${Y + 6}L${X + 6} ${Y + L - 6}"/>`;
    } else if (c.tipo === "escalera") {
      s += `<rect class="m-escalera" x="${X + 1}" y="${Y + 1}" width="${2 * L - 2}" height="${2 * L - 2}"/>`;
      for (let i = 1; i < 5; i++) s += `<path class="m-peldano" d="M${X + 4} ${Y + i * 12}h${2 * L - 8}"/>`;
    } else if (c.tipo === "foso" || c.tipo === "lanza" || c.tipo === "bloque") {
      const sig = { foso: "F", lanza: "L", bloque: "B" }[c.tipo];
      s += `<rect class="m-trampa" x="${X + 3}" y="${Y + 3}" width="${L - 6}" height="${L - 6}"/>`
        + texto(X + L / 2, Y + L / 2 + 5, sig, "m-letra-blanca", 14);
    } else if (MUEBLES_MAPA[c.tipo]) {
      const mu = MUEBLES_MAPA[c.tipo];
      s += `<rect class="m-mueble${c.tipo === "cofretrampa" ? " m-con-trampa" : ""}" x="${X + 2}" y="${Y + 2}" width="${w * L - 4}" height="${h * L - 4}" rx="3"/>`;
      const giro = h > w && mu.sigla.length > 2;
      s += giro
        ? `<text class="m-texto" font-size="10" transform="translate(${X + w * L / 2 + 4} ${Y + h * L / 2}) rotate(-90)">${t(mu.sigla)}</text>`
        : texto(X + w * L / 2, Y + h * L / 2 + 4, mu.sigla, "m-texto", 10);
    }
  }

  for (const c of monstruos) {
    const [x, y] = c.n, mo = MONSTRUOS_MAPA[c.tipo] || { sigla: "?", color: "#000" };
    s += `<circle cx="${x * L + L / 2}" cy="${y * L + L / 2}" r="12" fill="${mo.color}"/>`
      + texto(x * L + L / 2, y * L + L / 2 + 4, mo.sigla, "m-letra-blanca", 11);
  }

  // Letras, números y nombres van encima de todo
  for (const c of cosas) {
    const [x, y] = c.n, X = x * L, Y = y * L;
    if (c.tipo === "letra") s += texto(X + L / 2, Y + L / 2 + 8, c.extra, "m-letra", 22);
    if (c.tipo === "num") s += texto(X + L / 2, Y + L / 2 + 6, c.extra, "m-letra", c.extra.length > 2 ? 11 : 17);
    if (c.tipo === "texto") s += texto(X + L, Y + L / 2 + 6, c.extra, "m-letra", 16);
    if (c.tipo === "figura") s += `<circle cx="${X + L / 2}" cy="${Y + L / 2}" r="12" class="m-figura"/>` + texto(X + L / 2, Y + L / 2 + 6, "X", "m-letra-blanca", 16);
    if (c.tipo === "figura" || c.tipo === "nombre") {
      const nx = Math.min(Math.max(X + L / 2, 6 * c.extra.length), W * L - 6 * c.extra.length);
      s += texto(nx, c.tipo === "figura" ? Y + L + 9 : Y - 2, c.extra, "m-nombre", 10);
    }
  }

  return `<svg class="mapa" viewBox="-2 -2 ${W * L + 4} ${H * L + 4}" role="img" aria-label="Esquema del Mapa de la Misión ${n}">${s}</svg>`;
}

// Cuenta lo que hay que sacar de la caja para montar la Misión.
function preparacion(n) {
  const m = MAPAS[n];
  if (!m) return "";
  const cosas = leerCosas(m.cosas), monstruos = leerCosas(m.monstruos);
  const contar = (lista, tipo) => lista.filter(c => c.tipo === tipo).length;
  const linea = (num, texto) => num ? `<li><b>${num}</b> ${t(texto)}</li>` : "";
  const plural = (num, uno, varios) => num === 1 ? uno : varios;

  const mons = Object.entries(MONSTRUOS_MAPA)
    .map(([k, v]) => linea(contar(monstruos, k), plural(contar(monstruos, k), v.nombre, v.nombre === "Guerrero del Terror" ? "Guerreros del Terror" : v.nombre === "Abominación" ? "Abominaciones" : v.nombre + "s")))
    .join("");
  const figuras = cosas.filter(c => c.tipo === "figura")
    .map(c => `<li><b>1</b> Hechicero del Terror (hace de ${t(c.extra)}, en la X)</li>`).join("");
  const nombres = cosas.filter(c => c.tipo === "nombre").map(c => t(c.extra));
  const muebles = Object.entries(MUEBLES_MAPA)
    .map(([k, v]) => { const c = contar(cosas, k); return linea(c, c === 1 ? v.nombre : v.plural || v.nombre + "s"); }).join("");
  const bloq = contar(cosas, "bloq");
  const fichas = [
    linea(contar(cosas, "puerta"), plural(contar(cosas, "puerta"), "Puerta", "Puertas")),
    linea(contar(cosas, "secreta"), plural(contar(cosas, "secreta"), "Puerta Secreta", "Puertas Secretas")),
    linea(bloq, plural(bloq, "Casilla Bloqueada", "Casillas Bloqueadas") + " (las dobles cuentan como 2)"),
    linea(contar(cosas, "foso"), plural(contar(cosas, "foso"), "Trampa de Foso", "Trampas de Foso")),
    linea(contar(cosas, "lanza"), plural(contar(cosas, "lanza"), "Trampa de Lanza", "Trampas de Lanza")),
    linea(contar(cosas, "bloque"), plural(contar(cosas, "bloque"), "Trampa de Bloque Movedizo", "Trampas de Bloque Movedizo")),
    linea(contar(cosas, "escalera"), "Escalera")
  ].join("");

  return `
    <div class="rejilla prep">
      <div class="ficha"><p><b>Monstruos</b></p><ul>${mons}${figuras}</ul>
        ${nombres.length ? `<p class="pagina">Con nombre en el Mapa: ${nombres.join(", ")}.</p>` : ""}</div>
      <div class="ficha"><p><b>Muebles</b></p><ul>${muebles || "<li>Ninguno</li>"}</ul></div>
      <div class="ficha"><p><b>Puertas y fichas</b></p><ul>${fichas}</ul></div>
    </div>`;
}

const LEYENDA_MAPA = `
  <details class="leyenda">
    <summary>Cómo leer el esquema</summary>
    <ul>
      <li>Gris rayado: Roca Sólida, no se usa. Beige: pasillo. Blanco: habitación.</li>
      <li>Rectángulo marrón sobre una pared: Puerta. Morado con "S": Puerta Secreta (no la pongas hasta que la encuentren).</li>
      <li>Cuadro gris con aspa: Casilla Bloqueada. Rojo con F, L o B: Trampa de Foso, de Lanza o de Bloque Movedizo. Cofre en rojo: Cofre con Trampa.</li>
      <li>Círculos: Monstruos. Go Goblin, Or Orco, Ab Abominación, Es Esqueleto, Zo Zombi, Mo Momia, GT Guerrero del Terror, Ga Gárgola. X: el Hechicero del Terror haciendo de personaje.</li>
      <li>Muebles: Mesa, Tr Trono, Alq Banco de Alquimista, Hech Mesa de Hechicero, Lib Librería, Arm Armario, Chim Chimenea, Armas Estante de Armas, Co Cofre.</li>
      <li>Letras grandes: las de las Notas de la Misión.</li>
    </ul>
  </details>`;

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

