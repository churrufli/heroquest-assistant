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
