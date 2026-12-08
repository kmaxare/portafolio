---
paths:
  - "_data/**"
  - "casos/**"
---

# Contenido

- **Nunca inventes ni completes un `TODO`.** Si falta un dato, déjalo como `TODO` y avísame.
- No exageres nivel ni logros: usa los verbos y cifras tal como están.
- La tesis está **presentada**, no publicada. No enlaces el repositorio de la tesis.
- Caso confidencial (`confidential: true`): sin nombres reales de sistemas, sin logos, solo imágenes recreadas con datos ficticios, y la nota de confidencialidad visible arriba.
- Cada `case-card` lleva el título del **problema**, no el nombre del sistema.

## Página de caso (`_layouts/case.html`)

Front matter: `title`, `summary`, `role`, `team`, `duration`, `platform`, `confidential`, `cover`.
Secciones, cada una con `h2`, en este orden:
1. Contexto y problema
2. Mi rol, equipo y duración
3. Usuarios
4. Flujos
5. Tres decisiones de diseño (decisión + por qué)
6. Solución
7. Resultado y aprendizajes

Al final: "Volver a casos" y enlace al otro caso.
