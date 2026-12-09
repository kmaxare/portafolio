---
paths:
  - "**/*.html"
  - "assets/js/**"
---

# Componentes, secciones y JavaScript

## Catálogo de componentes

No hay includes: cada componente es un **bloque de HTML con su clase BEM** que se copia donde se usa. Los "parámetros" son las partes que cambian entre copias; las variantes son modificadores (`button--primary`).
Cada componente: bloque HTML + bloque en `components.css` + estados `:hover`, `:focus-visible` y `[aria-current]` si aplica. Todos aparecen en `catalogo/index.html`, que sirve de referencia para copiarlos.

| Componente | Parámetros | Notas |
|---|---|---|
| `button` | `label`, `href`, `variant` (`primary`·`ghost`·`outline`), `icon`, `download` | `<a>` si hay `href`. 44×44 px mínimo. En Figma: normal/pointed/select. |
| `tag` | `label`, `variant` (`solid`·`outline`·`soft`) | Texto oscuro, nunca blanco. |
| `section-header` | `id`, `title`, `intro` | `h2` **arriba** del contenido. |
| `case-card` | datos del caso | Escritorio (fase 7): horizontal, imagen cuadrada a la izquierda sobresaliendo del borde. Imagen, eyebrow, `h3` (título del problema), resumen, "Mi rol", tags, "Leer caso" con texto accesible único, `confidential-note` si aplica. Superficie según `accent`. |
| `timeline-item` | datos del cargo | Dentro de un `<ol>`. Línea y punto con `::before`, decorativos. |
| `skill-group` | `title`, `items`, `muted` | `h4` + `<ul class="skill-group__list">`: texto separado por " · " (como en Figma). "Aprendiendo" con `muted`. Sin logos ni barras. |
| `stat` | `value`, `label` | Cifra grande + etiqueta. |
| `research-card` | datos de la investigación | Preparada para lista tipo blog futura (fecha + etiqueta). Título en `<span lang="en">` si `title_lang: en`. |
| `game-card` | datos del juego | Más pequeña y simple que `case-card`. |
| `contact-link` | `label`, `href`, `icon` | Caja con borde, ícono + texto siempre visible, también en móvil. |
| `confidential-note` | — | Texto fijo, contraste AA. |
| `icon` | `name` | SVG inline copiado de `iconograpy/` (con su comentario de licencia), `aria-hidden="true"`, `fill="currentColor"`: mail, download, linkedin, github, arrow-left, arrow-right, menu, close, external. |

## Secciones

- **Header:** "Kevin Arenas" (enlace, no heading, grande y en negrita) + menú con anclas `#casos`, `#experiencia`, `#investigacion`, `#contacto`. Sin subtítulo de rol ni línea inferior. `menu.js` marca la sección visible con `aria-current="true"` (fondo oscuro).
- **Presentación** (`id="inicio"`): foto **cuadrada a la izquierda** (arriba y pequeña en celular) + `h1` (rol) + párrafo + "Lima, Perú · Disponible de inmediato · Presencial o remoto" + botones "Ver casos" (ghost) y "Descargar CV" (primary).
- **Experiencia:** `h3` empleador + `<ol>` de `timeline-item` (fechas en columna a la izquierda de la línea desde 768 px; punto oscuro) + panel "Herramientas y métodos" (`tools-panel`, fondo verde) con 4 `skill-group` apilados: a la **derecha** desde 1024 px, debajo en pantallas menores. **No es carrusel.**
- **Investigación:** `research-card` (etiqueta en MAYÚSCULAS; dónde se presentó, alineado a la derecha al final). Formas decorativas con CSS, `aria-hidden`, ocultas bajo 768 px.
- **Contacto:** todo **centrado**. `h2` "¡Conectemos!", frase, correo con ícono de sobre a tamaño medio (`mailto:`, `overflow-wrap: anywhere`), `contact-link`s como cajas con borde.
- **Anchos:** header y footer `.container` (1072 px de contenido); secciones `.container--narrow` (888 px), como en Figma.
- **Footer:** © año, "Hecho con HTML y CSS · Ver el código".

## Carrusel de casos

- Todas las tarjetas en el HTML (`<ul>`). Nunca se reemplaza contenido con JS.
- `overflow-x: auto` + `scroll-snap-type: x mandatory`; tarjetas `scroll-snap-align: start`.
- Escritorio: tarjeta ~2/3 del ancho, se asoma la siguiente. Móvil: ~88%.
- `carousel.js` (mejora progresiva): inserta flechas `<button>` con `aria-label`, `scrollBy` un ancho de tarjeta, deshabilita en extremos, oculta si todo cabe, muestra "1 de N".
- `aria-roledescription="carrusel"`, `aria-label="Casos de estudio"`, contenedor con `tabindex="0"`.
- Con `prefers-reduced-motion`, sin `scroll-behavior: smooth`.

## Menú móvil (`menu.js`)

- `<button aria-expanded="false" aria-controls="menu-principal">` con texto accesible "Abrir menú".
- Alterna estado; cierra con Escape (devuelve el foco al botón) y al elegir un enlace.
- Sin JS, el menú se ve desplegado.

## Lo que NO se replica de Figma

Colores que fallan contraste (p. ej. el coral `enfocado-200` de los botones: usar `enfocado-400`) · carrusel que cambia contenido · carrusel de herramientas con logos · botones solo-ícono en móvil · rol repetido en el header · altura fija de 900 px por sección.
