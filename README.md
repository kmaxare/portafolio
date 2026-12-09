# Portafolio de Kevin Arenas

Sitio estático hecho solo con HTML, CSS y un poco de JavaScript opcional. Sin instalaciones ni compilación.
Se publica en GitHub Pages: <https://kmaxare.github.io>

## Verlo en local

- **Rápido:** doble clic en `index.html`.
- **Recomendado:** en VS Code, extensión **Live Server** → clic derecho en `index.html` → *Open with Live Server*. Se recarga sola al guardar.

## Estructura

| Archivo / carpeta | Qué contiene |
|---|---|
| `index.html` | Página principal, con todas las secciones en orden. |
| `casos/<caso>/index.html` | Una página por caso de estudio. |
| `catalogo/index.html` | Catálogo de componentes (no se indexa en buscadores). |
| `assets/css/` | `tokens.css` → `base.css` → `layout.css` → `components.css`. |
| `assets/js/` | JavaScript mínimo y opcional (menú móvil, carrusel de casos, carrusel de herramientas). |
| `assets/img/` | Imágenes en WebP (`juegos/`, `herramientas/`, `casos/`). |
| `iconograpy/` | Íconos SVG originales (Font Awesome Free, licencia CC BY 4.0). |
| `.nojekyll` | Le indica a GitHub Pages que publique los archivos tal cual. |

## Bloques repetidos

El `<head>`, el header y el footer se repiten en cada página. Están marcados con `<!-- COPIA: ... -->`.
Si cambias uno, busca `COPIA:` en el proyecto y actualiza todas las páginas.

Las páginas usan **rutas relativas** (`assets/...` en la raíz, `../../assets/...` en los casos) para que funcionen tanto con doble clic como publicadas.
