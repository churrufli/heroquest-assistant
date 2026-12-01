# Asistente HeroQuest

Web sencilla que guía paso a paso a los jugadores y a Zargon durante una partida de HeroQuest (edición Avalon Hill), con consultas rápidas de héroes, monstruos, hechizos y glosario.

No necesita instalación: es HTML, CSS y JavaScript sin dependencias.

## Publicar en GitHub Pages

1. En GitHub, ve a **Settings → Pages**.
2. En **Source**, elige *Deploy from a branch*, la rama `main` y la carpeta `/ (root)`.
3. Guarda. En un par de minutos la web estará en `https://<tu-usuario>.github.io/heroquest-assistant/`.

Para probarla en tu ordenador, abre `index.html` con doble clic.

## Editar el contenido

Todo el contenido está en **`datos.js`**. No hace falta tocar nada más.

- **Guías paso a paso** (`guias`): cada guía tiene una lista de `pasos`. Añade un paso copiando una línea `{ titulo: "...", texto: "...", pagina: "..." },`.
- **Héroes, monstruos, hechizos y glosario**: una línea por elemento. Las columnas que se muestran salen de los campos de cada línea.
- Si no sabes un dato, escribe `"consultar manual"` y la web lo resaltará en amarillo.

Cuidado con las comillas y las comas: si la web se queda en blanco tras editar, suele faltar una de las dos.

## Qué sale del manual y qué falta

**Extraído del Libro de Reglas (Avalon Hill 2021):** preparación de la partida, turno del Héroe, las seis acciones, trampas (foso, bloque movedizo, lanza, cofre, saltar), turno de Zargon, muerte de un Héroe, final de la Misión y qué pasa entre Misiones. También el glosario, la ficha completa del Mago, el arma inicial de cada Héroe y 5 hechizos de ejemplo. Las notas de los monstruos salen del Libro de Misiones (pág. 34).

**Pendiente de completar en `datos.js` (aparece en amarillo):**
- Estadísticas de los 9 monstruos: están en la Pantalla del Controlador y en las Cartas de Monstruo, no en el manual.
- Ataque, defensa, cuerpo y mente del Bárbaro, el Enano y la Elfa (en sus Cartas de Personaje). Del Bárbaro el manual solo da Cuerpo 8 y Mente 2.
- Los hechizos que faltan: 2 de cada grupo heroico y 11 de Terror (en las cartas).
- Duración de Genio, Bola de Fuego y Bola en Llamas (la carta no la indica).

El manual no se sube al repositorio porque tiene copyright de Hasbro.
