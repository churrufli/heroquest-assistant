/*
 * DATOS DEL ASISTENTE HEROQUEST
 * ------------------------------
 * Este es el ÚNICO archivo que necesitas tocar para añadir o corregir contenido.
 * Reglas para editarlo sin romper nada:
 *   - Cada texto va entre comillas "así".
 *   - Separa cada elemento de una lista con una coma.
 *   - Si no sabes un dato, escribe "consultar manual": la web lo resaltará.
 * Fuente: Libro de Reglas de HeroQuest, edición Avalon Hill (2021), en español.
 * "pagina" es la página del Libro de Reglas donde se explica cada cosa.
 */

const DATOS = {
  info: {
    titulo: "Asistente HeroQuest",
    edicion: "Avalon Hill (2021)"
  },

  /*
   * GUÍAS PASO A PASO
   * Cada guía se recorre con "Siguiente paso".
   *   quien:  "heroe", "zargon" o "todos" (solo cambia el color).
   *   pasos:  lista de { titulo, texto, zargon, pagina, ir }
   *     texto:  qué hace el jugador que tiene el turno.
   *     zargon: (opcional) qué hace Zargon en ese momento.
   *     ir:     (opcional) id de otra guía, para mostrar un botón que lleva a ella.
   */
  guias: [
    {
      id: "preparacion",
      titulo: "Preparar la partida",
      quien: "zargon",
      pasos: [
        { titulo: "Elegid los roles", pagina: "5",
          texto: "Un jugador es Zargon. El resto son los Héroes: Bárbaro, Enano, Elfa y Mago. Si sois menos de cinco, alguien lleva más de un Héroe. Con menos de cuatro Héroes las Misiones son más difíciles." },
        { titulo: "Lee la Misión en silencio", pagina: "5",
          zargon: "Abre el Libro de Misiones (solo lo ves tú) y lee la Misión en silencio. La primera vez, juega la \"Misión 1: La Prueba\". Cada Misión tiene Texto del Pergamino, Mapa y Notas. Lee bien las Notas antes de empezar.",
          texto: "Los Héroes esperan. No podéis ver el Libro de Misiones." },
        { titulo: "Coloca el Tablero", pagina: "6",
          zargon: "Tablero horizontal en la mesa, con el logotipo de HeroQuest a la derecha y de cara a ti. Aún no pongas nada encima.",
          texto: "Ayudad a despejar la mesa." },
        { titulo: "Cartas y Hojas de Personaje", pagina: "6",
          zargon: "Pon las cuatro Cartas de Personaje boca arriba. Da a cada Héroe una Hoja de Personaje, algo para escribir, su Carta y su Figura.",
          texto: "Rellena tu Hoja de Personaje con tus Puntos Corporales y Mentales Iniciales (están en tu Carta). Si quieres, ponle nombre a tu Héroe." },
        { titulo: "Pantalla y Libro de Misiones", pagina: "7",
          zargon: "Pon la Pantalla del Controlador entre el Tablero y tú, y el Libro de Misiones entre la Pantalla y tú.",
          texto: "Nada que hacer." },
        { titulo: "Separa las piezas", pagina: "7",
          zargon: "Haz cuatro montones: Puertas, Muebles, Monstruos y Fichas. Para identificar los Monstruos, mira la última página del Libro de Misiones.",
          texto: "Nada que hacer." },
        { titulo: "Monta la Habitación de Inicio", pagina: "7",
          zargon: "Mira el Mapa de la Misión y coloca solo las piezas de la Habitación de Inicio (normalmente la de la Escalera). No pongas Trampas ni Puertas Secretas, y no reveles dónde está el Tesoro.",
          texto: "Coloca tu Figura donde indique Zargon." },
        { titulo: "Ordena las cartas", pagina: "7",
          zargon: "Nueve montones: Equipo, Tesoro, Artefacto, Monstruo, Hechizos de Terror, y Hechizos de Aire, Fuego, Agua y Tierra. Baraja el Tesoro boca abajo al alcance de todos. Artefactos y Hechizos de Terror, detrás de tu Pantalla. Cartas de Monstruo, boca arriba junto al Tablero.",
          texto: "Nada que hacer." },
        { titulo: "Repartid los Hechizos", pagina: "8",
          texto: "El Mago elige un Grupo de Hechizos (Aire, Fuego, Agua o Tierra). Luego la Elfa elige uno de los tres que quedan. Los dos restantes son para el Mago. Primera partida: Mago Fuego, Elfa Tierra y el resto para el Mago.",
          ir: "hechizos" },
        { titulo: "Coloca los dados", pagina: "8",
          zargon: "Deja 3 Dados Blancos de Combate y los 2 Dados Rojos al alcance de los Héroes. Quédate los otros 3 Dados Blancos.",
          texto: "Nada que hacer." },
        { titulo: "Empieza la Misión", pagina: "8 y 11",
          zargon: "Lee en voz alta \"Un Vistazo al Mundo de HeroQuest\" (pág. 9-10) y después el Texto del Pergamino de la Misión. El Mapa y las Notas siguen siendo secretos.",
          texto: "Escuchad el objetivo de la Misión. Empieza el Héroe sentado a la izquierda de Zargon y se sigue en el sentido de las agujas del reloj. Sugerencia: Bárbaro, Enano, Elfa y Mago (a la derecha de Zargon).",
          ir: "turno-heroe" }
      ]
    },
    {
      id: "turno-heroe",
      titulo: "Turno de un Héroe",
      quien: "heroe",
      pasos: [
        { titulo: "Decide el orden: mover o actuar", pagina: "11",
          texto: "Puedes moverte y luego hacer una acción, o hacer una acción y luego moverte. No puedes moverte un poco, hacer la acción y terminar de moverte." },
        { titulo: "Muévete", pagina: "11-12",
          texto: "Tira los 2 Dados Rojos: es el máximo de Casillas que puedes moverte. No hace falta gastarlas todas. No puedes moverte en diagonal, ni atravesar Paredes, ni pasar por encima de Monstruos. Sí puedes pasar por encima de otros Héroes. Solo entras en Habitaciones por las Puertas. No puedes terminar en la Casilla de otra figura, salvo en la Escalera o en un Foso.",
          zargon: "Vigila el movimiento con el Mapa de la Misión. Si el Héroe pisa una Trampa oculta, detenlo.",
          ir: "trampas" },
        { titulo: "Mira y abre Puertas (gratis)", pagina: "12",
          texto: "Mientras te mueves puedes mirar por un Pasillo o por una Puerta Abierta. Si estás junto a una Puerta Cerrada, pide a Zargon que la abra. Mirar y abrir Puertas no son acciones. Una Puerta abierta ya no se cierra.",
          zargon: "Coloca las Puertas, Casillas Bloqueadas y Monstruos que el Héroe vea en línea recta. Si abre una Puerta, coloca los Monstruos, Cofres y muebles de esa Habitación. No pongas Trampas ni Puertas Secretas, y no reveles el Tesoro." },
        { titulo: "Cosas que tampoco son acciones", pagina: "12",
          texto: "Caer en una Trampa, beber Pociones y recoger cosas se pueden hacer en cualquier momento de tu turno y no gastan tu acción." },
        { titulo: "Haz UNA acción", pagina: "11-20",
          texto: "Elige una de las seis: Atacar, Lanzar un Hechizo, Buscar Tesoros, Buscar Puertas Secretas, Buscar Trampas o Desactivar Trampas. Solo una por turno (y puede que no hagas ninguna).",
          ir: "acciones" },
        { titulo: "Termina tu turno", pagina: "11",
          texto: "Pasa el turno al Héroe de tu izquierda. Cuando todos los Héroes hayan jugado, es el turno de Zargon.",
          ir: "turno-zargon" }
      ]
    },
    {
      id: "acciones",
      titulo: "Las seis acciones del Héroe",
      quien: "heroe",
      pasos: [
        { titulo: "1. Atacar", pagina: "12-14",
          texto: "Ataca a un Monstruo adyacente (al lado, delante o detrás; no en diagonal salvo con ciertas Armas). Tira tantos Dados Blancos como indique tu Arma. Cada Calavera es 1 golpe; sin Calaveras, fallas. Solo un ataque por turno. Dagas y Ballestas atacan a distancia; Bastón y Espada Larga, en diagonal.",
          zargon: "Defiende con el Monstruo: tira sus Dados de Defensa (Tabla de Monstruos de la Pantalla). Cada Escudo Negro bloquea 1 golpe. Si sus Puntos Corporales llegan a 0, retíralo. Si sobrevive con daño, pon una Ficha de Calavera bajo la figura por cada golpe." },
        { titulo: "2. Lanzar un Hechizo", pagina: "14-15",
          texto: "Solo la Elfa y el Mago, y en lugar de atacar. El objetivo (tú, otro Héroe o un Monstruo) debe estar a la vista: traza una línea recta entre los centros de ambas Casillas. Si no cruza Pared, Puerta Cerrada, Héroe ni Monstruo, lo ves. Cada Hechizo se usa una vez por Misión: descarta la carta tras lanzarlo.",
          ir: "hechizos" },
        { titulo: "3. Buscar Tesoros", pagina: "15-16",
          texto: "Solo en Habitaciones sin Monstruos, y cada Héroe una vez por Habitación. Di \"Estoy buscando un Tesoro\" y no muevas la figura. Si no hay Tesoro Especial, coge una Carta de Tesoro, léela en voz alta y anota el Oro o las Pociones. Si había una Trampa de Cofre o Mobiliario sin buscar, se activa.",
          zargon: "Si las Notas indican un Tesoro Especial, léelo en voz alta (solo lo encuentra el primero que busque). Si sale Monstruo Errante, colócalo junto al Héroe y ataca de inmediato solo a ese Héroe. Si sale Peligro, el Héroe lee la carta y la sigue. Errantes y Peligros vuelven al mazo; barájalo antes de cada robo.",
          ir: "tesoro" },
        { titulo: "4. Buscar Puertas Secretas", pagina: "16-17",
          texto: "Solo si no ves ningún Monstruo. Di \"Estoy buscando Puertas Secretas\" y no te muevas. Para abrir una que encuentres, muévete junto a ella y declara que la abres.",
          zargon: "Pon una Ficha de Puerta Secreta en cada Puerta Secreta de esa Habitación o Pasillo. Cuando la abran, coloca lo que haya al otro lado." },
        { titulo: "5. Buscar Trampas", pagina: "17",
          texto: "Solo si no ves ningún Monstruo, y tienes que estar dentro de la Habitación. Di \"Busco Trampas\". Una vez descubierta, puedes saltarla o, en tu siguiente turno, desactivarla.",
          zargon: "Señala qué Casillas, Cofres o muebles tienen Trampa, pero no pongas Fichas: siguen sin activar.",
          ir: "trampas" },
        { titulo: "6. Desactivar Trampas", pagina: "19-20",
          texto: "Necesitas conocer la Trampa y tener un Conjunto de Herramientas (o ser el Enano). Antes de moverte, anuncia que vas a desactivarla y entra en su Casilla. Con Herramientas: tira 1 Dado de Combate; Calavera = caes y pierdes 1 Punto Corporal, Escudo = desactivada. Enano: solo falla con Escudo Negro. Una Trampa desactivada se retira." }
      ]
    },
    {
      id: "trampas",
      titulo: "Trampas",
      quien: "todos",
      pasos: [
        { titulo: "Foso", pagina: "17",
          texto: "Si caes: 1 Punto de Daño Corporal y se acaba tu turno. Dentro del Foso puedes buscar como si fuera una Habitación aparte. Atacas y defiendes con 1 dado menos (mínimo 1), y lo mismo los Monstruos. Normalmente sales en tu siguiente turno. Un Foso activado no se puede desactivar, pero sí saltar.",
          zargon: "Di \"¡Has caído en un Foso!\" y pon la Ficha de Foso bajo el Héroe." },
        { titulo: "Bloque Movedizo", pagina: "18",
          texto: "Si la activas, tira 3 Dados de Combate: cada Calavera es 1 Punto de Daño Corporal, y no puedes defenderte. Después elige avanzar o retroceder a una Casilla vacía; ahí termina tu turno. Esa Casilla queda bloqueada para siempre: no se puede saltar ni desactivar.",
          zargon: "Pon la Ficha de Bloque Movedizo bajo el Héroe y dale 3 Dados de Combate." },
        { titulo: "Lanza", pagina: "19",
          texto: "Al pisarla, tira 1 Dado de Combate. Calavera: 1 Punto de Daño Corporal y se acaba tu turno. Escudo: la esquivas y sigues moviéndote. Después la Trampa desaparece para siempre (no hay ficha)." },
        { titulo: "Cofre o Mobiliario", pagina: "19",
          texto: "Si buscas Tesoro en una Habitación sin haber buscado antes Trampas, se activa y termina tu turno. Si la desactivas, puedes buscar Tesoro en ese Cofre o mueble en tu siguiente turno.",
          zargon: "Aplica las consecuencias que indiquen las Notas de la Misión." },
        { titulo: "Saltar una Trampa", pagina: "19",
          texto: "Necesitas al menos 2 Casillas de movimiento y una Casilla libre al otro lado. Tira 1 Dado de Combate: si no sale Calavera, la saltas gastando 2 Casillas y puedes seguir. Si sale Calavera, la activas, sufres su daño, te quedas en su Casilla y se acaba tu turno. El Bloque Movedizo activado no se puede saltar." },
        { titulo: "Los Monstruos y las Trampas", pagina: "17 y 19",
          texto: "Los Monstruos no activan las Trampas ocultas. Con movimiento suficiente y Casilla libre al otro lado, siempre saltan un Foso. Si entran a propósito en un Foso, no sufren daño." }
      ]
    },
    {
      id: "turno-zargon",
      titulo: "Turno de Zargon",
      quien: "zargon",
      pasos: [
        { titulo: "Empieza tu turno", pagina: "20",
          zargon: "Empieza cuando todos los Héroes han jugado. Puedes mover todos los Monstruos que haya en el Tablero, uno a uno.",
          texto: "Los Héroes esperan." },
        { titulo: "Para cada Monstruo: mover o actuar primero", pagina: "20",
          zargon: "Cada Monstruo se mueve y hace una acción, o hace la acción y se mueve, pero no puede partir el movimiento. No usa dados para moverse: su máximo de Casillas está en la Tabla de Monstruos (Pantalla) y en su Carta. No tiene que gastarlo entero.",
          texto: "Nada que hacer." },
        { titulo: "Lo que un Monstruo NO puede hacer", pagina: "20",
          zargon: "Buscar Tesoros o Puertas Secretas, moverse o atacar en diagonal, pasar por encima de Héroes, atravesar Paredes, abrir o cerrar Puertas, ni compartir Casilla.",
          texto: "Nada que hacer." },
        { titulo: "Acción: atacar", pagina: "20-21",
          zargon: "Ataca a un Héroe adyacente (una vez por turno). Tira los Dados de Ataque de la Tabla de Monstruos. Cada Calavera es 1 golpe; sin Calaveras, falla.",
          texto: "Defiéndete: tira tus Dados de Defensa (normalmente 2; menos en un Foso o con ciertos Hechizos, y más con Armadura). Cada Escudo Blanco bloquea 1 golpe. Resta el resto de tus Puntos Corporales en la Hoja." },
        { titulo: "Acción: Hechizo de Terror", pagina: "21",
          zargon: "En lugar de atacar, un Monstruo puede lanzar un Hechizo de Terror si las Notas de la Misión se lo asignan, y solo contra un Héroe que vea. Cada Hechizo se usa una vez por Misión.",
          texto: "Sigue lo que diga la carta del Hechizo." },
        { titulo: "¿Un Héroe llega a 0 Puntos Corporales?", pagina: "21-22",
          texto: "Puedes salvarte bebiendo una Poción Curativa en ese momento, o lanzándote un Hechizo Curativo si aún no has hecho tu acción este turno. Tus compañeros ya no pueden salvarte. Si no te salvas, mueres y quedas fuera el resto de la Misión. En la siguiente Misión puedes jugar con el mismo Héroe con otro nombre. Tus cosas las puede recoger un Héroe que esté en tu Habitación; si no hay ninguno, el Monstruo se las queda y salen del juego." },
        { titulo: "¿Te faltan Monstruos?", pagina: "22",
          zargon: "Los Monstruos eliminados se pueden reutilizar si lo dice el Libro de Misiones. Si ya están todos los de un tipo en el Tablero, usa cualquier Monstruo del mismo color.",
          texto: "Nada que hacer." },
        { titulo: "Fin del turno de Zargon", pagina: "11",
          zargon: "Cuando hayas movido los Monstruos que quieras, vuelve a jugar el primer Héroe (el de tu izquierda).",
          texto: "Vuelve a empezar el turno de los Héroes.",
          ir: "turno-heroe" }
      ]
    },
    {
      id: "fin-mision",
      titulo: "Final de la Misión",
      quien: "todos",
      pasos: [
        { titulo: "¿Cuándo termina?", pagina: "22",
          texto: "Ganáis cuando cumplís el Objetivo y volvéis a la Escalera. La Misión acaba antes si volvéis a la Escalera sin cumplirlo o si mueren los cuatro Héroes." },
        { titulo: "Recompensa", pagina: "22",
          texto: "Si hay recompensa final, repartidla entre todos los Héroes." },
        { titulo: "Recuperaos", pagina: "22",
          texto: "Si completasteis la Misión y volvisteis a la Escalera, recuperáis los Puntos Corporales y Mentales Iniciales. Los Hechizos vuelven a quien los lanzó." },
        { titulo: "Visitad la Armería", pagina: "13 y 22",
          texto: "Con vuestras Monedas de Oro podéis comprar Armas y Armaduras del mazo de Equipo (no se agotan). Restad lo gastado en la Hoja de Personaje. Consejo del manual para el Mago: ahorra, porque puede comprar pocas cosas.",
          ir: "equipo" },
        { titulo: "Apuntadlo todo", pagina: "22",
          texto: "Marcad la Misión completada en la Hoja de Personaje y guardad la Hoja para la próxima sesión." },
        { titulo: "Casos especiales", pagina: "22",
          zargon: "Si un Héroe muere con un Artefacto y tus Monstruos lo roban, ponlo como Tesoro Especial al principio de la siguiente Misión. Si la Misión acaba en desastre o queda sin terminar, modifícala antes de repetirla (con el Mapa en Blanco del final del Libro de Misiones).",
          texto: "Nada que hacer." }
      ]
    }
  ],

  /*
   * ACOMPAÑANTE DE PARTIDA
   * Textos cortos de la pantalla "Jugar partida".
   * Las acciones del Héroe se toman de la guía "acciones" de más abajo.
   */
  partida: {
    // Orden de juego: desde la izquierda de Zargon, en el sentido de las agujas del reloj (pág. 11).
    heroes: ["Bárbaro", "Enano", "Elfa", "Mago"],
    turnoHeroe: [
      "Muévete: tira los 2 Dados Rojos. Puedes moverte antes o después de la acción, pero no partir el movimiento.",
      "Haz UNA acción (elige abajo cuál)."
    ],
    recordatorioHeroe: "Gratis, en cualquier momento del turno: mirar, pedir que se abra una Puerta, beber Pociones, recoger cosas. Zargon: coloca lo que el Héroe vea al mirar o al abrir una Puerta.",
    turnoZargon: [
      "Mueve cada Monstruo (como máximo su Movimiento de la Tabla de Monstruos), antes o después de su acción.",
      "Acción de cada Monstruo: atacar a un Héroe adyacente o lanzar un Hechizo de Terror (si las Notas de la Misión se lo asignan).",
      "Cada Héroe atacado se defiende: tira sus Dados de Defensa; cada Escudo Blanco bloquea 1 golpe. Anota el daño en la Hoja.",
      "¿Algún Héroe a 0 Puntos Corporales? Puede beber una Poción Curativa o lanzarse un Hechizo Curativo si aún no ha usado su acción. Si no, muere."
    ],
    recordatorioZargon: "Los Monstruos no pueden: moverse o atacar en diagonal, pasar por encima de Héroes, atravesar Paredes, abrir Puertas, buscar ni compartir Casilla. No activan Trampas."
  },

  /*
   * MISIONES (solo para Zargon)
   * Resumen de cada Misión del Libro de Misiones. Para jugar, usa siempre el Mapa del libro.
   *   pagina:     página del Libro de Misiones.
   *   objetivo:   qué deben conseguir los Héroes (resumen del Texto del Pergamino).
   *   errante:    Monstruo Errante de la Misión.
   *   notas:      reglas y sorpresas de la Misión (las letras son las del Mapa).
   *   personajes: (opcional) personajes especiales con sus características.
   */
  misiones: [
    { numero: 1, titulo: "La Prueba", pagina: "5", errante: "Orco",
      objetivo: "Entrar en las catacumbas de la tumba de Fellmarg y destruir a Verag, la Gárgola.",
      notas: [
        "Si quieres, avisa a los Héroes de que esta Misión no tiene Trampas ni Puertas Secretas, aunque les costará y necesitan cooperar.",
        "A. Las Armas del estante están rotas: nada de valor.",
        "B. Cofre vacío.",
        "C. La Momia que vigila la tumba ataca con 4 dados (uno más de lo normal).",
        "D. Primer Héroe que busque Tesoros: 84 Monedas de Oro.",
        "E. Primer Héroe que busque Tesoros: 120 Monedas de Oro."
      ] },
    { numero: 2, titulo: "El Rescate de Sir Ragnar", pagina: "7", errante: "Orco",
      objetivo: "Encontrar a Sir Ragnar y llevarlo vivo a la Escalera. Recompensa: 240 Monedas de Oro a repartir (nada si muere).",
      notas: [
        "Cuando los Héroes dan con Sir Ragnar, salta la alarma: pon ya en el Tablero el resto de Monstruos, Puertas y Muebles, con todas las Puertas abiertas.",
        "Sir Ragnar es la figura del Hechicero del Terror. Lo mueve el Héroe que abrió la Celda: tras su turno, tira 1 Dado Rojo. No ataca, defiende con 2 dados y le quedan 2 Puntos Corporales.",
        "No se pueden buscar Tesoros en la Celda.",
        "A. Cofre con Trampa de aguja envenenada: quien busque sin desactivarla pierde 1 Punto Corporal. Está vacío.",
        "B. Primer Héroe que busque: 60 Monedas de Oro y una Poción Curativa (hasta 4 Puntos Corporales)."
      ] },
    { numero: 3, titulo: "La Guarida del Caudillo Orco", pagina: "9", errante: "Orco",
      objetivo: "Eliminar a Ulag, el caudillo orco. Recompensa: 180 Monedas de Oro a repartir; cada Tesoro lo conserva quien lo encuentra.",
      notas: [
        "Para Ulag usa el Orco que lleva Espada Larga.",
        "A. Armería orca: quien busque primero se lleva un Bastón (igual que el de la Armería).",
        "B. Primer Héroe que busque: 24 Monedas de Oro y una Poción Curativa (hasta 4 Puntos Corporales)."
      ],
      personajes: [ { nombre: "Ulag", movimiento: "10", ataque: "4", defensa: "5", cuerpo: "2", mente: "3" } ] },
    { numero: 4, titulo: "El Oro del Príncipe Magnus", pagina: "11", errante: "Abominación",
      objetivo: "Recuperar los tres cofres robados por los orcos de Gulthor, un Guerrero del Terror. Recompensa: 240 Monedas de Oro.",
      notas: [
        "A. Los tres Cofres del príncipe (250 Monedas de Oro cada uno). Un Héroe solo puede llevar uno, y mientras lo lleva se mueve con 1 Dado Rojo.",
        "Los Héroes no pueden quedarse el Oro de los Cofres."
      ] },
    { numero: 5, titulo: "El Laberinto de Melar", pagina: "13", errante: "Zombi",
      objetivo: "Encontrar el Talismán de la Sabiduría en el laboratorio de Melar, con cuidado de las Trampas.",
      notas: [
        "A. Primer Héroe que busque: frasco con Poción Curativa (hasta 2 Puntos Corporales).",
        "B. La Gárgola parece una estatua: solo cobra vida cuando un Héroe abre la Puerta a la siguiente Habitación. Es invulnerable hasta que se mueva o ataque.",
        "C. Cofre con gas tóxico: quien busque sin desactivar pierde 2 Puntos Corporales. Contiene 144 Monedas de Oro.",
        "D. Primer Héroe que busque: el Talismán de la Sabiduría (Carta de Artefacto).",
        "E. Buscar Puertas Secretas no encuentra nada. Buscar Tesoros encuentra la Llave de Melar: el trono se aparta y revela una Puerta Secreta."
      ] },
    { numero: 6, titulo: "El Legado del Caudillo Orco", pagina: "15", errante: "Abominación",
      objetivo: "Los Héroes están presos en las mazmorras de Grak: recuperar su equipo y escapar por la Escalera.",
      notas: [
        "Empiezan en la Celda, donde no se pueden buscar Tesoros. Sin equipo ni Hechizos hasta recuperarlo: atacan con 1 dado y defienden con 2.",
        "A. El equipo está en el Armario: se encuentra al buscar Tesoros. Cada Héroe debe entrar a recoger lo suyo y entonces recupera sus Hechizos.",
        "B. Escalera a la libertad: el Héroe que llega ha escapado.",
        "Grak es una figura de Orco con un Bastón y la Capa de Archimago. Si muere, dale la Carta de Artefacto (interesa al Mago). Puede lanzar Miedo, Dormir y Tempestad (uno por turno, en lugar de atacar)."
      ],
      personajes: [ { nombre: "Grak", movimiento: "8", ataque: "4", defensa: "4", cuerpo: "3", mente: "3" } ] },
    { numero: 7, titulo: "El Mago Perdido", pagina: "17", errante: "Momia",
      objetivo: "Averiguar qué le ha pasado a Wardoz, el Mago del Rey. Recompensa: 100 Monedas de Oro a cada Héroe al volver a la Escalera.",
      notas: [
        "A. Estos Guerreros del Terror son de piedra: tiran 1 Dado de Defensa extra.",
        "B. Sala de Armas: el primer Héroe que busque encuentra la Armadura de Borin (Carta de Artefacto).",
        "C. Cofre con aguja envenenada: quien busque sin desactivar pierde 2 Puntos Corporales. Dentro, un líquido púrpura (no digas qué es): si lo bebe, se vuelve estatua 5 turnos, sin moverse pero invulnerable.",
        "D. El Zombi con túnica es Wardoz. Tras destruirlo, el primer Héroe que busque encuentra 144 Monedas de Oro y papeles que explican que la Magia del Terror lo convirtió en Zombi."
      ] },
    { numero: 8, titulo: "La Magia de Fuego", pagina: "19", errante: "Abominación",
      objetivo: "Destruir a Balur, el mago del fuego, en Darkfire Crag. Recompensa: 100 Monedas de Oro a cada Héroe.",
      notas: [
        "Para Balur usa el Hechicero del Terror. Es inmune a los Hechizos de fuego.",
        "Balur puede usar una vez cada uno: Bola en Llamas, Tormenta de Fuego, Tempestad, Invocar Orcos, Miedo y Huida Fugaz. Con Huida Fugaz salta a la Casilla XX del Mapa; no pongas su figura ahí hasta que abran esa Puerta.",
        "A. Cofre: 150 Monedas de Oro y la Varita de Celeridad (Carta de Artefacto)."
      ],
      personajes: [ { nombre: "Balur", movimiento: "8", ataque: "2", defensa: "5", cuerpo: "3", mente: "7" } ] },
    { numero: 9, titulo: "La Carrera Contra el Tiempo", pagina: "21", errante: "Abominación",
      objetivo: "Un guía traidor os ha abandonado en un laberinto: escapar volviendo a la Escalera.",
      notas: [
        "A. Habitación donde empiezan los Héroes.",
        "B. Cada uno de estos Cofres tiene 100 Monedas de Oro.",
        "C. Cofre con gas tóxico: quien busque sin desactivar pierde 3 Puntos Corporales. Dentro está el Elixir de Vida (Carta de Artefacto)."
      ] },
    { numero: 10, titulo: "El Castillo Misterioso", pagina: "23", errante: "El Fantasma de Ollar: se ríe a carcajadas y desaparece",
      objetivo: "Encontrar la entrada a la mina de oro bajo el castillo mágico de Ollar.",
      notas: [
        "Al cruzar una Puerta, el Héroe se detiene, tira 2 Dados Rojos y se teletransporta a la Casilla con ese número. Si está ocupada, quien estaba pierde 1 Punto Corporal y se teletransporta también. Solo una Puerta por turno.",
        "A. Si caen los dos Guerreros del Terror, el primer Héroe que busque encuentra el Anillo del Retorno (Carta de Artefacto).",
        "B. Entrada a la mina: quien entre puede coger 5.000 Monedas de Oro, pero mientras las lleve no ataca ni defiende. Si las suelta, desaparecen.",
        "Se acaba cuando no queda ningún Monstruo o cuando todos han vuelto a la Escalera (necesitan sacar 2 o 12 al cruzar una Puerta). Al terminar, cuéntales que el Oro de la mina no era de verdad."
      ] },
    { numero: 11, titulo: "El Bastión del Terror", pagina: "25", errante: "Abominación",
      objetivo: "Arrasar la fortaleza de orcos y goblins. Recompensa por cada Monstruo eliminado: Goblin 10, Orco 20, Abominación 30 y Guerrero del Terror 50 Monedas de Oro.",
      notas: [
        "A. Armería: el primer Héroe que busque encuentra un Escudo (como el de la Armería).",
        "B. La Gárgola parece una estatua. El Cofre es una Trampa: si buscan Tesoros sin desactivarla, la Gárgola despierta y ataca. Es invulnerable hasta que se mueva o ataque.",
        "C. Este Guerrero del Terror lleva el Azote de Orcos: quien lo mate se lo queda (Carta de Artefacto)."
      ] },
    { numero: 12, titulo: "Barak Tor: La Tumba del Señor de los Brujos", pagina: "27", errante: "Esqueleto",
      objetivo: "Recuperar la Estrella de Occidente de la tumba del Señor de los Brujos. Recompensa: 200 Monedas de Oro a repartir.",
      notas: [
        "A. Puertas falsas: no se abren.",
        "B. El Zombi sujeta la Estrella de Occidente.",
        "C. Bloque Movedizo especial: no se activa al pisarlo; se derrumba tras pasar el último Héroe y corta para siempre el camino a la Escalera.",
        "D. Tumba: el Señor de los Brujos despierta cuando entra el primer Héroe (figura del Hechicero del Terror). Lee el aviso del libro a los jugadores.",
        "E. Primer Héroe que busque: el Báculo Mágico, tras la librería (Carta de Artefacto).",
        "Señor de los Brujos: nada le hace daño salvo el Filo del Espíritu. Avanza 1 Casilla por turno y ataca con 2 dados. Puede lanzar Invocar Muertos Vivientes, Miedo, Dominación y Bola en Llamas."
      ] },
    { numero: 13, titulo: "En Busca del Filo del Espíritu", pagina: "29", errante: "Guerrero del Terror",
      objetivo: "Encontrar el Filo del Espíritu en un templo en ruinas y ponerlo a salvo.",
      notas: [
        "Bloques Movedizos distintos: quien cae tira 1 Dado Rojo y con 4, 5 o 6 pierde 1 Punto Corporal (con Yelmo, solo con 6). No afectan a Monstruos, no se ponen Fichas y no bloquean el paso.",
        "A. Primer Héroe que busque: el Filo del Espíritu (Carta de Artefacto).",
        "B. Cofre: 200 Monedas de Oro."
      ] },
    { numero: 14, titulo: "Retorno a Barak Tor", pagina: "31", errante: "Momia",
      objetivo: "Volver a Barak Tor y derrotar al Señor de los Brujos con el Filo del Espíritu.",
      notas: [
        "A. La Tumba está vacía.",
        "Señor de los Brujos (usa el Hechicero del Terror): solo el Filo del Espíritu le hace daño. Puede lanzar Invocar Muertos Vivientes, Miedo (dos veces), Bola en Llamas, Dominación y Tempestad.",
        "Si lo derrotan, deja el Anillo de Hechizos (Carta de Artefacto).",
        "Los Héroes que sigan vivos al final se ganan el título de Campeón."
      ],
      personajes: [ { nombre: "Señor de los Brujos", movimiento: "10", ataque: "5", defensa: "6", cuerpo: "4", mente: "6" } ] }
  ],

  /* CONSULTAS RÁPIDAS */

  // Héroes. Movimiento: todos tiran 2 Dados Rojos (pág. 11).
  heroes: [
    { nombre: "Bárbaro", arma: "Espada Ancha", ataque: "3", defensa: "2", movimiento: "2 Dados Rojos", cuerpo: "8", mente: "2",
      notas: "El más fuerte. Empieza con el Arma más poderosa (pág. 6 y 13).", fuente: "Carta de Personaje" },
    { nombre: "Enano", arma: "Espada Corta", ataque: "2", defensa: "2", movimiento: "2 Dados Rojos", cuerpo: "7", mente: "3",
      notas: "Desactiva Trampas sin Conjunto de Herramientas y solo falla con Escudo Negro (pág. 13 y 20).", fuente: "Carta de Personaje" },
    { nombre: "Elfa", arma: "Espada Corta", ataque: "2", defensa: "2", movimiento: "2 Dados Rojos", cuerpo: "6", mente: "4",
      notas: "Empieza cada Misión con 1 Grupo de Hechizos (3 Hechizos) (pág. 13).", fuente: "Carta de Personaje" },
    { nombre: "Mago", arma: "Daga", ataque: "1", defensa: "2", movimiento: "2 Dados Rojos", cuerpo: "4", mente: "6",
      notas: "Empieza cada Misión con 3 Grupos de Hechizos (9 Hechizos). No puede llevar Armadura normal ni Armas grandes. Armadura inicial: ninguna (pág. 6 y 13).", fuente: "Libro de Reglas, pág. 6 y Carta de Personaje" }
  ],

  // Monstruos del juego base (pág. 4). Las estadísticas NO están en el manual: están en la Pantalla y en las Cartas de Monstruo.
  // Las de aquí vienen de las Cartas de Monstruo.
  monstruos: [
    { nombre: "Orco",               movimiento: "8", ataque: "3", defensa: "2", cuerpo: "1", mente: "2", notas: "Más grandes y poderosos que los Goblins. Forman las huestes de Zargon: feroces, no los subestimes (Libro de Misiones, pág. 34).", fuente: "Carta de Monstruo" },
    { nombre: "Goblin",             movimiento: "10", ataque: "2", defensa: "1", cuerpo: "1", mente: "1", notas: "Pequeños y rápidos. Poca fuerza, pero peligrosos (Libro de Misiones, pág. 34).", fuente: "Carta de Monstruo" },
    { nombre: "Abominación",        movimiento: "6", ataque: "3", defensa: "3", cuerpo: "2", mente: "3", notas: "Humanoides anfibios enormes. Muy peligrosos incluso solos (Libro de Misiones, pág. 34).", fuente: "Carta de Monstruo" },
    { nombre: "Guerrero del Terror", movimiento: "7", ataque: "4", defensa: "4", cuerpo: "3", mente: "3", notas: "Fuertemente acorazados y a menudo con Armas encantadas (Libro de Misiones, pág. 34).", fuente: "Carta de Monstruo" },
    { nombre: "Hechicero del Terror", movimiento: "Según la Misión", ataque: "Según la Misión", defensa: "Según la Misión", cuerpo: "Según la Misión", mente: "Según la Misión",
      notas: "No tiene Carta de Monstruo: la figura representa a un personaje distinto en cada Misión. Apariciones en el Libro de Misiones: Misión 2, Sir Ragnar (aliado: lo mueve un Héroe con 1 Dado Rojo, no ataca, defiende con 2 dados, 2 Puntos Corporales). Misión 8, Balur (Mov 8, Ata 2, Def 5, Cuerpo 3, Mente 7; inmune al fuego). Misión 12, Señor de los Brujos (se mueve 1 Casilla, ataca con 2 dados; solo le daña el Filo del Espíritu). Misión 14, Señor de los Brujos (Mov 10, Ata 5, Def 6, Cuerpo 4, Mente 6; solo le daña el Filo del Espíritu). Detalles y Hechizos en Misiones (solo Zargon).", fuente: "Libro de Misiones, págs. 7, 19, 27 y 31" },
    { nombre: "Gárgola",            movimiento: "6", ataque: "4", defensa: "5", cuerpo: "3", mente: "4", notas: "Estatua de piedra animada. Su piel de piedra la hace muy difícil de herir (Libro de Misiones, pág. 34).", fuente: "Carta de Monstruo" },
    { nombre: "Esqueleto",          movimiento: "6", ataque: "2", defensa: "2", cuerpo: "1", mente: "0", notas: "Lentos pero implacables. El Hechizo Dormir no les afecta (Libro de Misiones, pág. 34; carta de Dormir, pág. 8).", fuente: "Carta de Monstruo" },
    { nombre: "Zombi",              movimiento: "5", ataque: "2", defensa: "3", cuerpo: "1", mente: "0", notas: "Lentos y torpes. El Hechizo Dormir no les afecta (Libro de Misiones, pág. 34; carta de Dormir, pág. 8).", fuente: "Carta de Monstruo" },
    { nombre: "Momia",              movimiento: "4", ataque: "3", defensa: "4", cuerpo: "2", mente: "0", notas: "Muy difíciles de vencer en combate individual. El Hechizo Dormir no les afecta (Libro de Misiones, pág. 34; carta de Dormir, pág. 8).", fuente: "Carta de Monstruo" }
  ],

  // Hechizos: 4 Grupos Heroicos de 3 (Aire, Fuego, Agua, Tierra) y 12 de Terror. Fuente: Cartas de Hechizo.
  hechizos: [
    { nombre: "Tempestad", grupo: "Aire", quien: "Mago o Elfa (según reparto)", efecto: "Un Monstruo elegido pierde su siguiente turno.", duracion: "Siguiente turno del Monstruo" },
    { nombre: "Ráfaga", grupo: "Aire", quien: "Mago o Elfa (según reparto)", efecto: "Un Héroe (también tú) tira el doble de Dados Rojos la próxima vez que se mueva.", duracion: "Próximo movimiento" },
    { nombre: "Genio", grupo: "Aire", quien: "Mago o Elfa (según reparto)", efecto: "Abre cualquier Puerta del Tablero (mostrando lo que hay detrás) o ataca con 5 Dados de Combate a un Monstruo en Línea de Visión.", duracion: "Inmediato" },
    { nombre: "Fuego de la Ira", grupo: "Fuego", quien: "Mago o Elfa (según reparto)", efecto: "1 Punto de Daño Corporal a un Monstruo, salvo que saque un 5 o 6 con 1 Dado Rojo.", duracion: "Inmediato" },
    { nombre: "Valentía", grupo: "Fuego", quien: "Mago o Elfa (según reparto)", efecto: "Un Héroe (también tú) tira 2 Dados de Combate extra la próxima vez que ataque.", duracion: "Hasta que no haya Monstruos en su Línea de Visión" },
    { nombre: "Bola de Fuego", grupo: "Fuego", quien: "Mago o Elfa (según reparto)", efecto: "2 Puntos de Daño Corporal a un Monstruo. El Monstruo tira 2 Dados Rojos: cada 5 o 6 reduce el daño en 1.", duracion: "Inmediato" },
    { nombre: "Agua Milagrosa", grupo: "Agua", quien: "Mago o Elfa (según reparto)", efecto: "Un Héroe (también tú) recupera hasta 4 Puntos Corporales, sin pasar de los iniciales.", duracion: "Inmediato" },
    { nombre: "Niebla", grupo: "Agua", quien: "Mago o Elfa (según reparto)", efecto: "En su siguiente movimiento, un Héroe (también tú) puede pasar sin ser visto por Casillas con Monstruos.", duracion: "Siguiente movimiento" },
    { nombre: "Dormir", grupo: "Agua", quien: "Mago o Elfa (según reparto)", efecto: "Un Monstruo no puede moverse, atacar ni defenderse. No funciona con Momias, Zombis ni Esqueletos.", duracion: "Hasta que se rompa: el Monstruo tira 1 Dado Rojo por Punto Mental; con un 6 se rompe" },
    { nombre: "Piel de Roca", grupo: "Tierra", quien: "Mago o Elfa (según reparto)", efecto: "Un Héroe (también tú) tira 1 Dado de Combate extra al defenderse.", duracion: "Hasta que el Héroe sufra 1 Punto de Daño Corporal" },
    { nombre: "Cura Corporal", grupo: "Tierra", quien: "Mago o Elfa (según reparto)", efecto: "Un Héroe (también tú) recupera hasta 4 Puntos Corporales, sin pasar de los iniciales.", duracion: "Inmediato" },
    { nombre: "A Través de la Roca", grupo: "Tierra", quien: "Mago o Elfa (según reparto)", efecto: "Un Héroe (también tú) atraviesa Paredes en su siguiente movimiento. ¡Cuidado! Si termina en Roca Sólida (zona sombreada del Mapa), queda atrapado para siempre.", duracion: "Siguiente movimiento" },
    { nombre: "Tempestad", grupo: "Terror", quien: "Zargon", efecto: "Un Héroe elegido pierde su siguiente turno.", duracion: "Siguiente turno del Héroe" },
    { nombre: "Invocar Muertos Vivientes", grupo: "Terror", quien: "Zargon", efecto: "Rodean y protegen a quien lo lanza. 1 Dado Rojo: 1-2 = 4 Esqueletos; 3-4 = 3 Esqueletos y 2 Zombis; 5-6 = 2 Zombis y 2 Momias.", duracion: "Inmediato" },
    { nombre: "Invocar Orcos", grupo: "Terror", quien: "Zargon", efecto: "Rodean y protegen a quien lo lanza. 1 Dado Rojo: 1-3 = 4 Orcos; 4-5 = 5 Orcos; 6 = 6 Orcos.", duracion: "Inmediato" },
    { nombre: "Dormir", grupo: "Terror", quien: "Zargon", efecto: "Un Héroe no puede moverse, atacar ni defenderse.", duracion: "Hasta que se rompa: el Héroe tira 1 Dado Rojo por Punto Mental; con un 6 se rompe" },
    { nombre: "Oxidación", grupo: "Terror", quien: "Zargon", efecto: "Una Espada o un Yelmo metálico queda inútil para siempre. No afecta a Artefactos.", duracion: "Permanente" },
    { nombre: "Rayo Mortífero", grupo: "Terror", quien: "Zargon", efecto: "Rayo en línea recta (horizontal, vertical o diagonal) hasta una Pared o Puerta Cerrada: 2 Puntos de Daño Corporal a todos los Héroes y Monstruos en su camino.", duracion: "Inmediato" },
    { nombre: "Bola en Llamas", grupo: "Terror", quien: "Zargon", efecto: "2 Puntos de Daño Corporal a un Héroe. El Héroe tira 2 Dados Rojos: cada 5 o 6 reduce el daño en 1.", duracion: "Inmediato" },
    { nombre: "Nube de Terror", grupo: "Terror", quien: "Zargon", efecto: "Paraliza a todos los Héroes de la misma Habitación o Pasillo: no pueden moverse, atacar ni defenderse.", duracion: "Hasta que se rompa: cada Héroe tira 1 Dado Rojo por Punto Mental; con un 6 se libera" },
    { nombre: "Dominación", grupo: "Terror", quien: "Zargon", efecto: "Un Héroe queda bajo el control de Zargon, que en su turno puede moverlo como un Monstruo y atacar a otros Héroes.", duracion: "Hasta que se rompa: el Héroe tira 1 Dado Rojo por Punto Mental; con un 6 se rompe" },
    { nombre: "Huida Fugaz", grupo: "Terror", quien: "Zargon", efecto: "Quien lo lanza se teletransporta a un lugar seguro marcado en el Mapa de la Misión.", duracion: "Inmediato" },
    { nombre: "Miedo", grupo: "Terror", quien: "Zargon", efecto: "Un Héroe entra en pánico y solo ataca con 1 Dado de Combate.", duracion: "Puede romperse en el siguiente turno: tira 1 Dado Rojo por Punto Mental; con un 6 se rompe" },
    { nombre: "Tormenta de Fuego", grupo: "Terror", quien: "Zargon", efecto: "3 Puntos de Daño Corporal a todos los Héroes y Monstruos de la Habitación (no a quien lo lanza). Cada víctima tira 2 Dados Rojos: cada 5 o 6 reduce el daño en 1. No se puede usar en Pasillos.", duracion: "Inmediato" }
  ],


  // Armería (Cartas de Equipo): se compra entre Misiones. Precio en Monedas de Oro.
  equipo: [
    { nombre: "Daga", tipo: "Arma", efecto: "Ataque 1 dado. Puede lanzarse a un Monstruo que veas, pero se pierde.", precio: "25" },
    { nombre: "Bastón", tipo: "Arma", efecto: "Ataque 1 dado. Ataca en diagonal. No se puede usar con Escudo.", precio: "100" },
    { nombre: "Espada Corta", tipo: "Arma", efecto: "Ataque 2 dados. No para el Mago.", precio: "150" },
    { nombre: "Hacha Enana", tipo: "Arma", efecto: "Ataque 2 dados. Puede lanzarse a un Monstruo que veas, pero se pierde.", precio: "200" },
    { nombre: "Espada Ancha", tipo: "Arma", efecto: "Ataque 3 dados. No para el Mago.", precio: "250" },
    { nombre: "Espada Larga", tipo: "Arma", efecto: "Ataque 3 dados. Ataca en diagonal. No para el Mago.", precio: "350" },
    { nombre: "Ballesta", tipo: "Arma", efecto: "Ataque 3 dados a cualquier Monstruo que veas, pero no a uno adyacente. Flechas ilimitadas. No para el Mago.", precio: "350" },
    { nombre: "Hacha de Batalla", tipo: "Arma", efecto: "Ataque 4 dados. No se puede usar con Escudo. No para el Mago.", precio: "450" },
    { nombre: "Yelmo", tipo: "Armadura", efecto: "+1 Dado de Defensa. No para el Mago.", precio: "125" },
    { nombre: "Escudo", tipo: "Armadura", efecto: "+1 Dado de Defensa. No con Hacha de Batalla ni Bastón. No para el Mago.", precio: "150" },
    { nombre: "Cota de Malla", tipo: "Armadura", efecto: "+1 Dado de Defensa. Combina con Yelmo y/o Escudo. No para el Mago.", precio: "500" },
    { nombre: "Brazaletes", tipo: "Armadura", efecto: "+1 Dado de Defensa. Combina con Yelmo y/o Escudo.", precio: "550" },
    { nombre: "Coraza", tipo: "Armadura", efecto: "+2 Dados de Defensa, pero te mueves con 1 Dado Rojo. Combina con Yelmo y/o Escudo. No para el Mago.", precio: "850" },
    { nombre: "Poción de Velocidad", tipo: "Poción", efecto: "Tiras el doble de dados la próxima vez que te muevas. Un solo uso.", precio: "200" },
    { nombre: "Agua Bendita", tipo: "Otro", efecto: "En lugar de atacar: mata a un Muerto Viviente (Esqueleto, Zombi o Momia). Un solo uso.", precio: "400" },
    { nombre: "Conjunto de Herramientas", tipo: "Otro", efecto: "Permite intentar desactivar Trampas descubiertas y no activadas (mira la acción Desactivar Trampas).", precio: "250" }
  ],

  // Artefactos (Cartas de Artefacto): se encuentran en las Misiones.
  artefactos: [
    { nombre: "Armadura de Borin", efecto: "+2 Dados de Defensa sin ralentizar. Combina con Yelmo y/o Escudo. No para el Mago." },
    { nombre: "Báculo Mágico (Bastón del Mago)", efecto: "Solo el Mago. Ataque 2 dados y ataca en diagonal." },
    { nombre: "Capa de Archimago (Capa de Mago)", efecto: "Solo el Mago. +1 Dado de Defensa." },
    { nombre: "Elixir de Vida", efecto: "Devuelve la vida a un Héroe muerto con todos sus Puntos Corporales y Mentales. Un solo uso." },
    { nombre: "Espada Larga de la Fortuna", efecto: "Ataque 3 dados y en diagonal. Una vez por Misión puedes repetir 1 Dado de Ataque. No para el Mago." },
    { nombre: "Azote de Orcos", efecto: "Espada corta: ataque 2 dados; ataca dos veces si es contra un Orco. No para el Mago." },
    { nombre: "Filo del Fantasma", efecto: "Daga: ataque 1 dado. Una vez por Misión, el objetivo no puede defenderse." },
    { nombre: "Filo del Espíritu", efecto: "Ataque 3 dados, o 4 contra Muertos Vivientes. No para el Mago." },
    { nombre: "Anillo de Retorno", efecto: "Un solo uso: devuelve a todos los Héroes que su portador vea al punto de partida de la Misión." },
    { nombre: "Anillo de Fortaleza", efecto: "+1 Punto Corporal." },
    { nombre: "Anillo de Hechizos", efecto: "Permite lanzar dos veces un Hechizo elegido al empezar la Misión." },
    { nombre: "Talismán de la Sabiduría", efecto: "+1 Punto Mental mientras lo lleves." },
    { nombre: "Varita de Celeridad (Varita Mágica)", efecto: "Permite lanzar dos Hechizos distintos en el mismo turno." },
    { nombre: "Vara de Telekinesis", efecto: "Una vez por Misión: un Monstruo pierde su siguiente turno (resiste con un 6 tirando 1 Dado Rojo por Punto Mental)." }
  ],

  // Cartas de Tesoro: lo que puede salir al buscar Tesoros sin Tesoro Especial.
  tesoro: [
    { nombre: "Oro o joyas", efecto: "15, 25, 35 (Gema) o 50 (Joyas) Monedas de Oro. Anótalo. No vuelve al mazo." },
    { nombre: "Poción Curativa", efecto: "Bébela cuando quieras: recuperas tantos Puntos Corporales como saques en 1 Dado Rojo (sin pasar de los iniciales). No vuelve al mazo." },
    { nombre: "Poción Heroica", efecto: "Bébela antes de atacar: haces dos ataques en lugar de uno. No vuelve al mazo." },
    { nombre: "Poción de Defensa", efecto: "+2 Dados de Combate la próxima vez que te defiendas. No vuelve al mazo." },
    { nombre: "Poción de Fuerza", efecto: "+2 Dados de Combate la próxima vez que ataques. No vuelve al mazo." },
    { nombre: "Peligro", efecto: "Caes en un agujero o te alcanza una flecha: pierdes 1 Punto Corporal y acaba tu turno. Vuelve al mazo." },
    { nombre: "Monstruo Errante", efecto: "Zargon coloca el Monstruo Errante de la Misión junto a ti y te ataca enseguida. Vuelve al mazo." },
    { nombre: "Nada", efecto: "No encuentras nada." }
  ],

  // Glosario de términos del juego (resumidos del Libro de Reglas).
  glosario: [
    { termino: "Adyacente", definicion: "Casilla justo al lado, delante o detrás. La diagonal no cuenta, salvo con Armas que lo permitan (pág. 12)." },
    { termino: "Línea de Visión", definicion: "Línea recta entre los centros de dos Casillas. Si no cruza Pared, Puerta Cerrada, Héroe ni Monstruo, el objetivo es visible, aunque toque una esquina (pág. 14)." },
    { termino: "Calavera", definicion: "Cara del Dado de Combate que cuenta como 1 golpe al atacar (pág. 13)." },
    { termino: "Escudo Blanco", definicion: "Cara del Dado de Combate con la que un Héroe bloquea 1 golpe (pág. 21)." },
    { termino: "Escudo Negro", definicion: "Cara del Dado de Combate con la que un Monstruo bloquea 1 golpe (pág. 13)." },
    { termino: "Dados Rojos", definicion: "Los Héroes tiran 2 para moverse. También se usan en algunos Hechizos (pág. 11)." },
    { termino: "Puntos Corporales", definicion: "Fuerza física. Si llegan a 0, el Héroe muere salvo que se salve (pág. 6 y 21)." },
    { termino: "Puntos Mentales", definicion: "Sabiduría, inteligencia y resistencia a la magia (pág. 6)." },
    { termino: "Dados de Ataque / Defensa", definicion: "Cuántos Dados de Combate tiras al atacar o defender. Cambian con Armas, Armaduras y Hechizos (pág. 6)." },
    { termino: "Escalera", definicion: "Inicio y salida de la Misión. Solo allí estáis a salvo. Se puede compartir Casilla en ella (pág. 11)." },
    { termino: "Casilla Bloqueada", definicion: "Muro extra. Nadie puede pasar por ella (pág. 13)." },
    { termino: "Ficha de Calavera", definicion: "Marca el daño recibido por un Monstruo que aguanta más de un golpe (pág. 13)." },
    { termino: "Monstruo Errante", definicion: "Aparece al sacar su carta al buscar Tesoro. Ataca enseguida al Héroe que buscaba. Las Notas de la Misión dicen cuál es (pág. 15)." },
    { termino: "Peligro", definicion: "Carta del mazo de Tesoro con un efecto negativo. Se lee y se sigue (pág. 15)." },
    { termino: "Tesoro Especial", definicion: "Tesoro descrito en las Notas de la Misión. Solo lo encuentra el primer Héroe que busque en esa Habitación (pág. 15)." },
    { termino: "Artefacto", definicion: "Tesoro Especial con poderes (Armas, Armaduras u objetos). Se puede dar a otro Héroe en tu turno (pág. 16)." },
    { termino: "Poción", definicion: "Se bebe en cualquier momento, incluso varias a la vez. Solo puedes darla a otro Héroe en tu turno (pág. 16)." },
    { termino: "Armería", definicion: "Entre Misiones, se compran Armas y Armaduras del mazo de Equipo con Monedas de Oro (pág. 13)." },
    { termino: "Texto del Pergamino", definicion: "Parte de la Misión que Zargon lee en voz alta al principio (pág. 5)." },
    { termino: "Notas de la Misión", definicion: "Información secreta de Zargon sobre Habitaciones, Tesoros y Trampas (pág. 5)." },
    { termino: "Grupo de Hechizos", definicion: "Tres Hechizos de un mismo elemento: Aire, Fuego, Agua o Tierra (pág. 8)." },
    { termino: "Hechizo de Terror", definicion: "Hechizo de Zargon. Lo lanzan los Monstruos que indiquen las Notas de la Misión (pág. 21)." },
    { termino: "Conjunto de Herramientas", definicion: "Equipo de la Armería necesario para desactivar Trampas (el Enano no lo necesita) (pág. 19)." }
  ]
};
