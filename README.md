# Asistente HeroQuest

Web sencilla para jugar a HeroQuest (edición Avalon Hill) sin parar a leer el manual. El botón **Jugar partida** dice a quién le toca y qué tiene que hacer en su turno, con una lista para ir marcando. Debajo están las reglas paso a paso y las consultas rápidas (héroes, monstruos, hechizos y glosario).

No necesita instalación: es HTML, CSS y JavaScript sin dependencias.

## Publicar en GitHub Pages

1. En GitHub, ve a **Settings → Pages**.
2. En **Source**, elige *Deploy from a branch*, la rama `main` y la carpeta `/ (root)`.
3. Guarda. En un par de minutos la web estará en `https://<tu-usuario>.github.io/heroquest-assistant/`.

Para probarla en tu ordenador, abre `index.html` con doble clic.

## Editar el contenido

Todo el contenido está en **`datos.js`**. No hace falta tocar nada más.

- **Misiones** (`misiones`): resumen de las 14 Misiones para Zargon (objetivo, Monstruo Errante, notas y personajes especiales).
- **Mapas** (`mapas.js`): esquema propio de cada Mapa (roca, puertas, muebles, trampas y monstruos con coordenadas). La web lo dibuja y cuenta qué piezas sacar de la caja. No es la imagen del libro, que tiene copyright.
- **Textos del turno** (`partida`): las listas del turno del Héroe y de Zargon.
- **Guías paso a paso** (`guias`): cada guía tiene una lista de `pasos`. Añade un paso copiando una línea `{ titulo: "...", texto: "...", pagina: "..." },`.
- **Héroes, monstruos, hechizos y glosario**: una línea por elemento. Las columnas que se muestran salen de los campos de cada línea.
- Si no sabes un dato, escribe `"consultar manual"` y la web lo resaltará en amarillo.

Cuidado con las comillas y las comas: si la web se queda en blanco tras editar, suele faltar una de las dos.

## Qué sale del manual y qué falta

**Extraído del Libro de Reglas (Avalon Hill 2021):** preparación de la partida, turno del Héroe, las seis acciones, trampas (foso, bloque movedizo, lanza, cofre, saltar), turno de Zargon, muerte de un Héroe, final de la Misión y qué pasa entre Misiones. También el glosario, la ficha completa del Mago, el arma inicial de cada Héroe y 5 hechizos de ejemplo. Las notas de los monstruos salen del Libro de Misiones (pág. 34).

**Extraído de las cartas (PDF de cartas):** estadísticas de los 4 Héroes y de 8 Monstruos, y los 24 Hechizos (12 heroicos y 12 de Terror).

**También de las cartas:** Armería (16 objetos con precio), 14 Artefactos y el contenido del mazo de Tesoro.

**Pendiente de completar en `datos.js` (aparece en amarillo):**
- Nada imprescindible. El Hechicero del Terror no tiene estadísticas fijas: su ficha lista sus apariciones en las Misiones.

## Derechos de autor

Es una ayuda no oficial para quien ya tiene el juego. HeroQuest es una marca de Hasbro y la web no está relacionada con Hasbro ni con Avalon Hill.

- No se suben el manual, los libros ni imágenes o escaneos de cartas, mapas o ilustraciones.
- Las reglas, misiones, cartas y hechizos están resumidos con palabras propias. No se copian los textos para leer en voz alta (Texto del Pergamino, "Un Vistazo al Mundo de HeroQuest") ni las descripciones de las cartas.
- Se mantienen los datos de juego (nombres, números, objetivos) porque hacen falta para usar la web, siempre junto al juego original.
