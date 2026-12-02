/*
 * PIEZAS DE CADA MISIÓN (solo Zargon)
 * Qué sacar de la caja para montar cada Misión: el total de figuras, muebles y fichas.
 * No incluye dónde va cada cosa: para colocarlas usa siempre el Mapa del Libro de Misiones.
 */
const PIEZAS = {
  1: {
    monstruos: ["5 Goblins","6 Orcos","1 Abominación","4 Esqueletos","2 Zombis","2 Momias","3 Guerreros del Terror","1 Gárgola"],
    muebles: ["2 Mesas","1 Trono","1 Banco de Alquimista","1 Mesa de Hechicero","1 Tumba","2 Librerías","1 Armario","1 Potro de Tortura","1 Chimenea","1 Estante de Armas","3 Cofres"],
    fichas: ["12 Puertas","5 Casillas Bloqueadas (las dobles cuentan como 2)","1 Escalera"],
    conNombre: "Verag"
  },
  2: {
    monstruos: ["10 Goblins","10 Orcos","1 Abominación","1 Hechicero del Terror (hace de Sir Ragnar)"],
    muebles: ["2 Mesas","1 Armario","1 Potro de Tortura","1 Cofre","1 Cofre con Trampa"],
    fichas: ["10 Puertas","1 Puerta Secreta","6 Casillas Bloqueadas (las dobles cuentan como 2)","1 Escalera"]
  },
  3: {
    monstruos: ["8 Goblins","7 Orcos","3 Abominaciones","1 Guerrero del Terror"],
    muebles: ["2 Mesas","1 Armario","1 Chimenea","1 Estante de Armas","1 Cofre"],
    fichas: ["9 Puertas","3 Casillas Bloqueadas (las dobles cuentan como 2)","1 Trampa de Foso","1 Escalera"],
    conNombre: "Ulag"
  },
  4: {
    monstruos: ["6 Goblins","12 Orcos","1 Abominación","1 Guerrero del Terror"],
    muebles: ["1 Mesa","1 Armario","1 Potro de Tortura","1 Chimenea","3 Cofres"],
    fichas: ["14 Puertas","1 Puerta Secreta","13 Casillas Bloqueadas (las dobles cuentan como 2)","3 Trampas de Foso","4 Trampas de Lanza","1 Escalera"],
    conNombre: "Gulthor"
  },
  5: {
    monstruos: ["3 Orcos","6 Esqueletos","4 Zombis","3 Momias","1 Gárgola"],
    muebles: ["1 Mesa","1 Trono","1 Banco de Alquimista","2 Librerías","1 Armario","1 Potro de Tortura","1 Cofre con Trampa"],
    fichas: ["13 Puertas","2 Puertas Secretas","10 Casillas Bloqueadas (las dobles cuentan como 2)","4 Trampas de Foso","2 Trampas de Lanza","1 Trampa de Bloque Movedizo","1 Escalera"]
  },
  6: {
    monstruos: ["11 Goblins","12 Orcos","3 Abominaciones"],
    muebles: ["2 Mesas","1 Armario","1 Potro de Tortura","1 Chimenea","1 Estante de Armas"],
    fichas: ["10 Puertas","6 Casillas Bloqueadas (las dobles cuentan como 2)","3 Trampas de Foso","1 Escalera"],
    conNombre: "Grak"
  },
  7: {
    monstruos: ["10 Esqueletos","1 Zombi","1 Momia","4 Guerreros del Terror","1 Gárgola"],
    muebles: ["1 Mesa","1 Banco de Alquimista","1 Chimenea","1 Estante de Armas","1 Cofre","1 Cofre con Trampa"],
    fichas: ["11 Puertas","8 Casillas Bloqueadas (las dobles cuentan como 2)","2 Trampas de Foso","1 Escalera"],
    conNombre: "Wardoz"
  },
  8: {
    monstruos: ["6 Orcos","11 Esqueletos","5 Zombis","2 Momias","1 Hechicero del Terror (hace de Balur)"],
    muebles: ["1 Mesa","1 Mesa de Hechicero","2 Librerías","1 Cofre"],
    fichas: ["16 Puertas","2 Puertas Secretas","11 Casillas Bloqueadas (las dobles cuentan como 2)","4 Trampas de Foso","6 Trampas de Lanza","1 Escalera"]
  },
  9: {
    monstruos: ["10 Goblins","10 Orcos","2 Abominaciones","2 Guerreros del Terror"],
    muebles: ["1 Mesa","1 Chimenea","2 Cofres","1 Cofre con Trampa"],
    fichas: ["12 Puertas","2 Puertas Secretas","5 Casillas Bloqueadas (las dobles cuentan como 2)","1 Escalera"]
  },
  10: {
    monstruos: ["4 Goblins","5 Orcos","4 Esqueletos","2 Zombis","2 Momias","3 Guerreros del Terror"],
    muebles: [],
    fichas: ["10 Puertas","1 Escalera"]
  },
  11: {
    monstruos: ["9 Goblins","7 Orcos","2 Abominaciones","4 Guerreros del Terror","1 Gárgola"],
    muebles: ["2 Mesas","1 Trono","1 Banco de Alquimista","1 Librería","1 Armario","1 Potro de Tortura","1 Chimenea","1 Estante de Armas","1 Cofre con Trampa"],
    fichas: ["16 Puertas","1 Puerta Secreta","9 Casillas Bloqueadas (las dobles cuentan como 2)","4 Trampas de Foso","1 Escalera"]
  },
  12: {
    monstruos: ["5 Esqueletos","5 Zombis","2 Momias","1 Gárgola","1 Hechicero del Terror (hace de Señor de los Brujos)"],
    muebles: ["1 Mesa","1 Tumba","2 Librerías"],
    fichas: ["15 Puertas","4 Puertas Secretas","12 Casillas Bloqueadas (las dobles cuentan como 2)","2 Trampas de Foso","3 Trampas de Lanza","1 Trampa de Bloque Movedizo","1 Escalera"]
  },
  13: {
    monstruos: ["3 Goblins","7 Orcos","3 Abominaciones","4 Esqueletos","1 Momia","2 Guerreros del Terror"],
    muebles: ["2 Mesas","1 Cofre"],
    fichas: ["13 Puertas","8 Casillas Bloqueadas (las dobles cuentan como 2)","2 Trampas de Lanza","6 Trampas de Bloque Movedizo","1 Escalera"]
  },
  14: {
    monstruos: ["13 Esqueletos","5 Zombis","4 Momias","1 Hechicero del Terror (hace de Señor de los Brujos)"],
    muebles: ["1 Trono","1 Tumba"],
    fichas: ["14 Puertas","1 Puerta Secreta","10 Casillas Bloqueadas (las dobles cuentan como 2)","2 Trampas de Foso","1 Escalera"]
  }
};
