# Portafolio de Kevin Arenas

Sitio estático hecho con Jekyll, HTML y CSS. Se publica en GitHub Pages: <https://kmaxare.github.io>

## Correrlo en local (Windows)

1. Instalar Ruby con **Ruby+Devkit** desde <https://rubyinstaller.org> (versión 3.x, marcar la opción de MSYS2 al final).
2. En esta carpeta, instalar dependencias (solo la primera vez):
   ```
   gem install bundler
   bundle install
   ```
3. Levantar el sitio:
   ```
   bundle exec jekyll serve
   ```
4. Abrir <http://localhost:4000>. Los cambios se recargan al guardar (salvo `_config.yml`, que requiere reiniciar).

## Estructura

| Carpeta / archivo | Qué contiene |
|---|---|
| `_data/*.yml` | Todo el contenido (textos, experiencia, casos...). Se edita aquí, no en el HTML. |
| `_includes/components/` | Piezas reutilizables con parámetros (botón, tag, tarjeta...). |
| `_includes/sections/` | Secciones de la página principal. |
| `_layouts/` | Plantillas de página (`default`, `case`). |
| `index.html` | Orden de las secciones: una línea `{% include %}` por sección. |
| `assets/css/` | `tokens.css` → `base.css` → `layout.css` → `components.css`. |
| `assets/js/` | JavaScript mínimo como mejora progresiva. |
| `assets/img/` | Imágenes en WebP. |
