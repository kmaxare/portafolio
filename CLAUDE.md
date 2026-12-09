# Portafolio de Kevin Arenas — kmaxare.github.io

Sitio estático personal en GitHub Pages: página principal con desplazamiento + una página por caso de estudio.
Rol que comunica: **Diseñador UX/UI y desarrollador full stack**, con investigación en datos educativos como diferenciador.
Público: reclutadores en Lima, Perú. Deben entender quién soy en 30 segundos, también en el celular.

## Cómo trabajamos (siempre)

- Responde en español.
- **Un paso a la vez.** Antes de escribir código de una fase, explica en pocas líneas qué vas a crear y espera mi OK.
- **Explica el código** en lenguaje simple: tengo que poder defenderlo en una entrevista. Simple y legible antes que ingenioso.
- **No inventes contenido.** Todo `TODO` queda como `TODO` visible hasta que yo lo escriba. Nada de lorem ipsum ni logros que no te di.
- **Confidencialidad:** el caso "Acompañamiento a estudiantes en riesgo" es de un empleador anterior. Nunca nombres reales de sistemas, logos ni capturas reales; solo imágenes recreadas que yo te pase, con la nota: *"Proyecto bajo acuerdo de confidencialidad: imágenes recreadas con fines ilustrativos."*
- **Commits pequeños** al cerrar cada fase, mensaje en español. No hagas push sin que te lo pida.
- Si algo es ambiguo o contradice una buena práctica, pregúntame antes de asumir.
- Al terminar una fase, marca su casilla en "Estado" de este archivo.

## Decisiones técnicas

- **HTML y CSS puro**, sin generador ni compilación (sin Jekyll, sin Ruby). GitHub Pages publica los archivos tal cual; hay un `.nojekyll` en la raíz.
- **Páginas:** `index.html`, `casos/<slug>/index.html` (una por caso), `catalogo/index.html` (noindex, fuera del menú).
- **Bloques repetidos** (`<head>`, header, footer) se copian en cada página entre `<!-- COPIA: nombre -->` y `<!-- FIN COPIA: nombre -->`. Al cambiar uno, buscar `COPIA:` y actualizar todas las páginas.
- **Contenido** escrito directamente en el HTML. Agregar, quitar o reordenar ítems = copiar/mover el bloque `<li>` o `<article>` correspondiente.
- **Rutas relativas** (`assets/...` en la raíz, `../../assets/...` en los casos) para que funcione con doble clic y publicado.
- **CSS puro** en `assets/css/` (`tokens.css`, `base.css`, `layout.css`, `components.css`). Sin Sass, frameworks ni Tailwind.
- **JS mínimo, vanilla, sin librerías, como mejora progresiva** (`assets/js/menu.js`, `assets/js/carousel.js`). Sin JS la página funciona y se ve completa.
- Sin backend ni formulario.
- Imágenes WebP en `assets/img/`, con `width`/`height` y `loading="lazy"` (excepto la foto de la presentación).
- Íconos: SVG de Font Awesome Free en `iconograpy/`, copiados inline. Conservar su comentario de licencia (CC BY 4.0). Si falta uno, pedírselo a Kevin.
- Fuente **Manrope** (Google Fonts, 400/500/700, `display=swap` + `preconnect`).
- Pruebo en local abriendo `index.html` o con Live Server de VS Code.
- Todo lo que está en el repositorio queda accesible públicamente (incluidos `CLAUDE.md` y `.claude/`).

## Orden de secciones en index.html

1. Header (nombre + menú: Casos · Experiencia · Investigación · Contacto)
2. Presentación
3. Casos (carrusel horizontal con scroll-snap)
4. Experiencia (+ bloque "Herramientas y métodos" al final)
5. Investigación
6. Otros proyectos (videojuegos; sin entrada en el menú)
7. Contacto
8. Footer

Las reglas detalladas se cargan solas según el archivo que se edite:
- `.claude/rules/tokens-css.md` → al tocar `assets/css/`
- `.claude/rules/componentes.md` → al tocar cualquier `.html` o `assets/js/`
- `.claude/rules/contenido.md` → al tocar cualquier `.html`

## Calidad (no negociable)

- HTML semántico: `header`, `nav`, `main`, `section` con `aria-labelledby`, `footer`. Un solo `h1`; jerarquía sin saltos.
- Enlace "Saltar al contenido" como primer elemento enfocable.
- `lang="es"`, `<title>` y `meta description` por página, Open Graph, favicon "KA".
- Contraste WCAG AA: usar solo tokens semánticos (ver regla de tokens).
- `:focus-visible` en todo lo interactivo; área táctil mínima 44×44 px.
- Responsive en 360, 768, 1280 y 1440 px. Sin scroll horizontal de la página.
- `prefers-reduced-motion` respetado.
- Lighthouse móvil ≥ 90 en las cuatro categorías.

## Referencia visual (Figma, solo lectura)

Archivo "Projects", `fileKey: pOm846Ws99Z8osvkTAt07O`, página "Page 1". Nunca modifiques el archivo.
Escritorio: presentación `6:9144`, casos `36:24392`, experiencia `38:24686`, investigación `45:25311`, contacto `45:25493`.
Móvil: `6:9146`, `37:24590`, `38:24757` (herramientas `45:25232`), `45:25419`, `48:25771`.
Componentes en el frame `resources` (`6:9149`).
El conector de Figma no logra abrir este archivo: usar las **capturas de escritorio en `referencias/`** (`one` presentación, `two` casos, `three` experiencia, `four` investigación, `five` contacto). Son referencia, no se copian los puntos de "Lo que NO se replica de Figma".

## Estado

- [x] 1. Andamiaje (README, index.html base, tokens, base)
- [x] 2. Header, menú móvil y footer
- [x] 3. Componentes base + página `catalogo/index.html` (noindex, fuera del menú)
- [x] 4. Presentación + Contacto
- [ ] 5. Experiencia + Habilidades
- [ ] 6. Investigación
- [ ] 7. Casos + carrusel
- [ ] 8. Otros proyectos
- [ ] 9. Plantilla de caso + 2 páginas de caso (estructura con TODO)
- [ ] 10. Revisión final y lista de TODO pendientes
