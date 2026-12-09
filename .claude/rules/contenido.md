---
paths:
  - "**/*.html"
---

# Contenido

- El contenido inicial de cada sección está en `primer-mensaje.md` del primer commit (`git show bf9f1d3:primer-mensaje.md`), escrito en YAML. Se pasa al HTML **tal cual**, con sus `TODO`, en la fase de cada sección.

- **Nunca inventes ni completes un `TODO`.** Si falta un dato, déjalo como `TODO` y avísame.
- No exageres nivel ni logros: usa los verbos y cifras tal como están.
- La tesis está **presentada**, no publicada. No enlaces el repositorio de la tesis.
- Caso confidencial (`confidential: true`): sin nombres reales de sistemas, sin logos, solo imágenes recreadas con datos ficticios, y la nota de confidencialidad visible arriba.
- Cada `case-card` lleva el título del **problema**, no el nombre del sistema.

## Página de caso (`casos/<slug>/index.html`)

Datos al inicio de la página: `title`, `summary`, `role`, `team`, `duration`, `platform`, nota de confidencialidad si aplica, `cover`.
Secciones, cada una con `h2`, en este orden:
1. Contexto y problema
2. Mi rol, equipo y duración
3. Usuarios
4. Flujos
5. Tres decisiones de diseño (decisión + por qué)
6. Solución
7. Resultado y aprendizajes

Al final: "Volver a casos" y enlace al otro caso.
