/*
 * DATOS DEL ASISTENTE HEROQUEST
 * ------------------------------
 * Este es el ÚNICO archivo que necesitas tocar para añadir o corregir contenido.
 * Reglas para editarlo sin romper nada:
 *   - Cada texto va entre comillas "así".
 *   - Separa cada elemento de una lista con una coma.
 *   - Si no sabes un dato, escribe "consultar manual": la web lo resaltará.
 * Fuente: manual de HeroQuest, edición Avalon Hill (2021), en español.
 */

const DATOS = {
  info: {
    titulo: "Asistente HeroQuest",
    edicion: "Avalon Hill (2021)"
  },

  /*
   * GUÍAS PASO A PASO
   * Cada guía es una secuencia que se recorre con "Siguiente paso".
   *   quien:  "heroe", "zargon" o "todos" (solo cambia el color de la guía).
   *   pasos:  lista de { titulo, texto, pagina }.
   *     pagina: página del manual donde está la regla (para comprobarla).
   */
  guias: [
    {
      id: "preparacion",
      titulo: "Preparar la partida",
      quien: "todos",
      pasos: [
        { titulo: "consultar manual", texto: "consultar manual", pagina: "consultar manual" }
      ]
    },
    {
      id: "turno-heroe",
      titulo: "Turno de un héroe",
      quien: "heroe",
      pasos: [
        { titulo: "consultar manual", texto: "consultar manual", pagina: "consultar manual" }
      ]
    },
    {
      id: "turno-zargon",
      titulo: "Turno de Zargon",
      quien: "zargon",
      pasos: [
        { titulo: "consultar manual", texto: "consultar manual", pagina: "consultar manual" }
      ]
    },
    {
      id: "fin-mision",
      titulo: "Final de la misión",
      quien: "todos",
      pasos: [
        { titulo: "consultar manual", texto: "consultar manual", pagina: "consultar manual" }
      ]
    }
  ],

  /* CONSULTAS RÁPIDAS */

  // Héroes: atributos de la ficha de personaje.
  heroes: [
    { nombre: "Bárbaro", ataque: "consultar manual", defensa: "consultar manual", movimiento: "consultar manual", cuerpo: "consultar manual", mente: "consultar manual", notas: "consultar manual" },
    { nombre: "Enano",   ataque: "consultar manual", defensa: "consultar manual", movimiento: "consultar manual", cuerpo: "consultar manual", mente: "consultar manual", notas: "consultar manual" },
    { nombre: "Elfo",    ataque: "consultar manual", defensa: "consultar manual", movimiento: "consultar manual", cuerpo: "consultar manual", mente: "consultar manual", notas: "consultar manual" },
    { nombre: "Mago",    ataque: "consultar manual", defensa: "consultar manual", movimiento: "consultar manual", cuerpo: "consultar manual", mente: "consultar manual", notas: "consultar manual" }
  ],

  // Monstruos: copia una línea por cada monstruo del manual.
  monstruos: [
    { nombre: "consultar manual", movimiento: "consultar manual", ataque: "consultar manual", defensa: "consultar manual", cuerpo: "consultar manual", mente: "consultar manual", notas: "consultar manual" }
  ],

  // Hechizos: personaje = "Mago", "Elfo" o "Zargon".
  hechizos: [
    { nombre: "consultar manual", personaje: "consultar manual", efecto: "consultar manual", duracion: "consultar manual" }
  ],

  // Glosario de términos del juego.
  glosario: [
    { termino: "consultar manual", definicion: "consultar manual" }
  ]
};
