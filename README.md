# Asistente HeroQuest

**Web:** https://churrufli.github.io/heroquest-assistant/

Web sencilla para jugar a HeroQuest (edición Avalon Hill) sin parar a leer el manual. El botón **Jugar partida** dice a quién le toca y qué tiene que hacer en su turno, con una lista para ir marcando. Debajo están las reglas paso a paso y las consultas rápidas (héroes, monstruos, hechizos y glosario).

No necesita instalación: es HTML, CSS y JavaScript sin dependencias. Para probarla en tu ordenador, abre `index.html` con doble clic.

## Editar el contenido

Todo el contenido está en **`datos.js`**. No hace falta tocar nada más.

- **Misiones** (`misiones`): resumen de las 14 Misiones para Zargon (objetivo, Monstruo Errante, notas y personajes especiales).
- **Piezas** (`piezas.js`): qué sacar de la caja en cada Misión (totales de monstruos, muebles y fichas). La web no incluye los Mapas: para colocar las piezas se usa el Libro de Misiones.
- **Textos del turno** (`partida`): las listas del turno del Héroe y de Zargon.
- **Guías paso a paso** (`guias`): cada guía tiene una lista de `pasos`. Añade un paso copiando una línea `{ titulo: "...", texto: "...", pagina: "..." },`.
- **Héroes, monstruos, hechizos y glosario**: una línea por elemento. Las columnas que se muestran salen de los campos de cada línea.
- Si no sabes un dato, escribe `"consultar manual"` y la web lo resaltará en amarillo.

Cuidado con las comillas y las comas: si la web se queda en blanco tras editar, suele faltar una de las dos.

## Aviso

Ayuda no oficial hecha por aficionados para quien ya tiene el juego. HeroQuest es una marca de Hasbro; esta web no está relacionada con Hasbro ni con Avalon Hill. No incluye textos ni imágenes de los libros: solo resúmenes propios. Para jugar necesitas el juego original.
