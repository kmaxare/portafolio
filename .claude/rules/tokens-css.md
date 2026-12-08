---
paths:
  - "assets/css/**"
---

# Tokens y CSS

Los componentes **nunca** usan colores ni medidas sueltas. Tres capas:
1. **Primitivos** (vienen de Figma) → 2. **Semánticos** (qué significa) → 3. **De componente** (`--button-bg`, `--card-surface`…) que apuntan a semánticos.
Cambiar un primitivo o un semántico actualiza todo el sitio.

## Capa 1: primitivos

```css
:root {
  --typography-100: #9B9EC3; --typography-200: #686DA6; --typography-300: #474A77;
  --typography-400: #292B45; --typography-500: #191A2A; --typography-600: #000000;

  --principal-100: #C1EBE8; --principal-200: #82D8D0; --principal-300: #44C4B9;
  --principal-400: #319B92; --principal-500: #236E68;

  --secundario-100: #FFDBB5; --secundario-200: #FFB86B; --secundario-300: #FF9828;
  --secundario-400: #E37600; --secundario-500: #A05300;

  --enfocado-100: #FABDB8; --enfocado-200: #F47C72; --enfocado-300: #EF4334;
  --enfocado-400: #D11F10; --enfocado-500: #93160B;

  --neutral-000: #FFFFFF; --neutral-100: #FFF8EF; --neutral-200: #FFD6A1;

  --space-0: 2px;  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;
  --space-4: 16px; --space-5: 20px; --space-6: 24px; --space-7: 32px;
  --space-8: 48px; --space-9: 64px; --space-10: 96px;

  --radius-none: 0; --radius-1: 12px; --radius-2: 24px; --radius-full: 999px;
  --stroke-1: 1px; --stroke-2: 2px;

  --font-family: "Alexandria", system-ui, sans-serif;
  --font-h1: clamp(2.125rem, 1.5rem + 2.6vw, 3.625rem); /* 34 → 58 */
  --font-h2: clamp(1.75rem, 1.3rem + 1.9vw, 2.5rem);    /* 28 → 40 */
  --font-h3: clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem);    /* 20 → 24 */
  --font-h4: 1.25rem;
  --font-body: 1rem;
  --font-small: 0.875rem;
  --font-xsmall: 0.75rem;   /* solo metadatos, nunca párrafos */
  --line-height-heading: 1.25;
  --line-height-body: 1.5;
}
```

## Capa 2: semánticos (cumplen WCAG AA; no volver a la columna "no usar")

| Token | Valor | Contraste | No usar |
|---|---|---|---|
| `--color-bg` | `--neutral-100` | — | — |
| `--color-text` | `--typography-400` | 13.1:1 | — |
| `--color-text-strong` | `--typography-500` | — | — |
| `--color-text-muted` | `--typography-300` | 6.5:1 sobre principal-100 | `--typography-200` (3.7:1) |
| `--color-action` | `--enfocado-400` | 5.4:1 con blanco | `--enfocado-200` (2.6:1) |
| `--color-action-hover` | `--enfocado-500` | — | — |
| `--color-on-action` | `--neutral-000` | — | — |
| `--color-link` | `--enfocado-400` | 5.1:1 sobre bg | `--enfocado-200` (2.5:1) |
| `--color-tag-bg` | `--principal-300` | — | — |
| `--color-tag-text` | `--typography-500` | 8.1:1 | blanco (2.1:1) |
| `--color-tag-text-soft` | `--principal-500` | 4.7:1 sobre principal-100 | `--principal-300` |
| `--color-border` | `--typography-400` | — | — |
| `--color-nav-active-bg` | `--typography-400` | — | — |
| `--color-focus` | `--enfocado-400` | anillo 2–3px + `outline-offset` | — |
| `--surface-principal` | `--principal-100` | tarjeta de proyecto | — |
| `--surface-secundario` | `--secundario-100` | tarjeta de proyecto / tesis | — |

## Convenciones

- Nombres BEM: `.bloque__elemento--modificador`.
- `components.css` en el mismo orden que el catálogo de componentes.
- Secciones sin altura fija: padding vertical `--space-10` (escritorio) y `--space-8` (móvil).
- `scroll-margin-top` en secciones si el header queda fijo.
- Botones con radio 0 (como en Figma); tags en píldora (`--radius-full`); tarjetas con borde `--stroke-1` `--color-border`.
