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
| `case-card` | datos del caso | Imagen, eyebrow, `h3` (título del problema), resumen, "Mi rol", tags, "Leer caso" con texto accesible único, `confidential-note` si aplica. Superficie según `accent`. |
| `timeline-item` | datos del cargo | Dentro de un `<ol>`. Línea y punto con `::before`, decorativos. |
| `skill-group` | `title`, `items`, `muted` | `h4` + `<ul>`. "Aprendiendo" con `muted` (tags outline). Sin logos ni barras. |
| `stat` | `value`, `label` | Cifra grande + etiqueta. |
| `research-card` | datos de la investigación | Preparada para lista tipo blog futura (fecha + etiqueta). Título en `<span lang="en">` si `title_lang: en`. |
| `game-card` | datos del juego | Más pequeña y simple que `case-card`. |
| `contact-link` | `label`, `href`, `icon` | Texto siempre visible, también en móvil. |
| `confidential-note` | — | Texto fijo, contraste AA. |
| `icon` | `name` | SVG inline copiado de `iconograpy/` (con su comentario de licencia), `aria-hidden="true"`, `fill="currentColor"`: mail, download, linkedin, github, arrow-left, arrow-right, menu, close, external. |

## Secciones

- **Header:** "Kevin Arenas" (enlace, no heading) + menú con anclas `#casos`, `#experiencia`, `#investigacion`, `#contacto`. Sin subtítulo de rol.
- **Presentación:** foto + `h1` (rol) + párrafo + "Lima, Perú · Disponible de inmediato · Presencial o remoto" + botones "Ver casos" (ghost) y "Descargar CV" (primary).
- **Experiencia:** `h3` empleador + `<ol>` de `timeline-item` + "Herramientas y métodos": 4 `skill-group` visibles (4 col → 2×2 → 1 col). **No es carrusel.**
- **Investigación:** `research-card`. Formas decorativas con CSS, `aria-hidden`, ocultas bajo 768 px.
- **Contacto:** `h2` "¡Conectemos!", frase, correo grande (`mailto:`, `overflow-wrap: anywhere`), `contact-link`s.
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

Colores que fallan contraste · carrusel que cambia contenido · carrusel de herramientas con logos · botones solo-ícono en móvil · rol repetido en el header · altura fija de 900 px por sección.
