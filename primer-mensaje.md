# Primer mensaje para Claude Code (se usa una sola vez)

Lee `CLAUDE.md` y las reglas de `.claude/rules/`. Ahí está todo lo permanente del proyecto.

Este mensaje trae el **contenido inicial** para crear los archivos de `_data/`. Cuando estén creados, el contenido vive en esos YAML y este texto ya no hace falta.
Cópialo tal cual en la fase correspondiente; los `TODO` los completo yo, no los reemplaces.

## Contenido inicial de `_data/`

### `profile.yml`
```yaml
name: "Kevin Arenas Cancapa"
short_name: "Kevin Arenas"
role: "Diseñador UX/UI y desarrollador full stack"
intro: "Más de 4 años construyendo sistemas para una universidad, con Django y Angular. En el último año asumí también el diseño UX/UI: flujos, lineamientos visuales y componentes para un equipo de 8 personas. Hoy curso la Maestría en Informática en la PUCP, donde investigo con datos educativos."
location: "Lima, Perú"
availability: "Disponible de inmediato · Presencial o remoto"
photo: "/assets/img/kevin-arenas.webp"
photo_alt: "Kevin Arenas Cancapa, con credencial de evento académico"
cv: "/assets/cv/Kevin-Arenas-Cancapa-CV.pdf"
```

### `cases.yml`
```yaml
- slug: chatbot-shipibo-conibo
  url: /casos/chatbot-shipibo-conibo/
  eyebrow: "Proyecto de curso · Maestría PUCP"
  title: "TODO: título del problema (no del sistema)"
  summary: "TODO: 2 frases de contexto. No usar el texto de relleno del diseño."
  role: "Presentación de la información y diseño del flujo de interacción para estudiantes de primaria"
  tags: ["TODO", "TODO"]
  image: "/assets/img/casos/chatbot-cover.webp"   # TODO: captura REAL del prototipo
  image_alt: "TODO"
  accent: principal
  confidential: false

- slug: acompanamiento-estudiantes
  url: /casos/acompanamiento-estudiantes/
  eyebrow: "Plataforma institucional · Web y móvil"
  title: "Acompañar a estudiantes en riesgo de dejar la universidad"
  summary: "TODO: 2 frases."
  role: "Lógica y flujos de acompañamiento (citas, sesiones, notas y evaluación)"
  tags: ["Flujos", "Web y móvil", "3 perfiles"]
  image: "/assets/img/casos/acompanamiento-cover.webp"   # imagen RECREADA, datos ficticios
  image_alt: "TODO"
  accent: secundario
  confidential: true
```

### `experience.yml`
```yaml
employer: "Universidad Adventista de Chile"
mode: "Remoto · mar. 2022 – oct. 2026"
items:
  - dates: "sep. 2025 – oct. 2026"
    title: "Desarrollador de software con función de diseño UX/UI"
    description: "Introduje el diseño previo al desarrollo en un equipo de 8 personas. Rediseñé la experiencia de un sistema de carga horaria docente, definí los flujos de una plataforma de acompañamiento estudiantil e implementé OpenReplay y Sentry."   # Kevin: revisar
  - dates: "may. 2024 – sep. 2025"
    title: "Desarrollador full stack semi-senior"
    description: "Configuré Docker y pipelines de GitLab CI, y realicé despliegues a producción."   # Kevin: revisar/ampliar
  - dates: "mar. 2022 – abr. 2024"
    title: "Desarrollador full stack junior"
    description: "Construí una plataforma de encuestas y evaluación docente, y un módulo de ciclos de calidad, con Django REST Framework, PostgreSQL y Angular."   # Kevin: revisar
```

### `skills.yml`
```yaml
- title: "Diseño UX/UI"
  items: ["Figma", "Flujos de usuario", "Wireframes y prototipos", "Lineamientos visuales y componentes", "Análisis de sesiones (OpenReplay)"]
- title: "Desarrollo"
  items: ["Python", "Django REST Framework", "Angular", "TypeScript", "PostgreSQL", "HTML y CSS", "Git", "Docker", "GitLab CI", "Sentry"]
- title: "Datos e investigación"
  items: ["Python (pandas)", "Análisis factorial exploratorio (EFA)", "Teoría de respuesta al ítem (IRT)", "Análisis de clases latentes (LCA)", "Datos de PISA"]   # TODO: agregar herramienta (R / Python / Mplus)
- title: "Aprendiendo"
  muted: true
  items: ["SQL avanzado", "Machine learning"]
```

### `research.yml`
```yaml
- eyebrow: "Tesis de maestría · PUCP"
  date: "2026-11"
  date_label: "Nov. 2026"
  title: "Latent Profiles of Academic Achievement Among Rural Students in Peru: An Integrated EFA–IRT–LCA Analysis of PISA Data"
  title_lang: en          # <span lang="en"> para lectores de pantalla
  credits: "Con Eric Raphael Huiza Pereyra (asesor)"
  summary:
    - "Con datos de PISA 2022 de 3,720 estudiantes rurales, combinamos análisis factorial, teoría de respuesta al ítem y análisis de clases latentes. Identificamos 4 perfiles de rendimiento, con una brecha de 91.5 puntos entre el más alto y el más bajo."
    - "Lo más revelador: los colegios públicos rurales no comparten una misma desventaja. El grupo más grande (37%) es el más motivado y creativo, pero tiene los menores recursos familiares y la menor alfabetización financiera."
  stats:
    - { value: "3,720", label: "estudiantes rurales" }
    - { value: "4", label: "perfiles de rendimiento" }
    - { value: "91.5", label: "puntos de brecha (TODO: área de PISA)" }
  methods: "EFA · IRT · LCA · PISA 2022"
  venue: "Presentado en WAIMLAp 2026, IA-PUCP (Lima)"
  status: "Maestría: sustentación prevista en 2027"
  link: null              # sin enlace hasta que el artículo esté publicado
```

### `games.yml`
```yaml
profile: "https://kevin-max.itch.io"
intro: "Desarrollo videojuegos en Godot como proyecto personal."
items:
  - { name: "Faculty Fight", role: "Líder del proyecto", url: "TODO", image: "TODO" }
  - { name: "Proyect", role: "Colaborador, comunidad Godot en español", url: "TODO", image: "TODO" }
  - { name: "The Duplicator", role: "Desarrollo en solitario", url: "TODO", image: "TODO" }
```

### `contact.yml`
```yaml
title: "¡Conectemos!"
text: "Busco trabajo como diseñador UX/UI, analista funcional o desarrollador full stack. Presencial en Lima o remoto."
email: "kmrincana@gmail.com"
links:
  - { label: "Descargar CV", href: "/assets/cv/Kevin-Arenas-Cancapa-CV.pdf", icon: download, download: true }
  - { label: "LinkedIn", href: "TODO", icon: linkedin }
  - { label: "GitHub", href: "https://github.com/kmaxare", icon: github }
repo: "https://github.com/kmaxare/kmaxare.github.io"
```

---

Empieza resumiéndome en 3–4 líneas lo que entendiste del proyecto y proponme la **fase 1** de la lista "Estado" de `CLAUDE.md`. No escribas código todavía.
