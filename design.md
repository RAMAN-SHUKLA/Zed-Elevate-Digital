# Design: Zed Elevate Digital

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: atmospheric
- Shape of the first page: kept (restyle)
- Theme: Lumen (deal 3/3, seed minimalistic-premium-clean-digital-fe42·8aae0be0·2026-12-05·r0)
- Axes: dark/roman-serif/warm · posture: restrained

## Tokens
`src/tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(11.5% 0.018 230); --color-paper-2: oklch(15% 0.02 230); --color-paper-3: oklch(19% 0.022 230);
  --color-ink: oklch(96% 0.008 220); --color-ink-2: oklch(84% 0.015 220); --color-muted: oklch(68% 0.02 225);
  --color-rule: oklch(26% 0.022 230); --color-rule-2: oklch(35% 0.028 230); --rule-blueprint: oklch(96% 0.008 220 / 0.05);
  --color-accent: oklch(84% 0.14 198); --color-accent-2: oklch(76% 0.12 215); --color-accent-ink: oklch(13% 0.02 230);
  --color-live: oklch(80% 0.13 155); --color-focus: oklch(84% 0.14 198);
  --font-display: "Instrument Serif", ui-serif, Georgia, serif;
  --font-body: "Geist", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: "Geist Mono", ui-monospace, monospace;
  --radius-card: 10px; --radius-pill: 999px; --rule-hair: 1px;
  --shadow-card: 0 28px 64px -30px oklch(4% 0.02 290 / 0.8);
}
```

## Controls
- Primary: solid molten brass pill (`--color-accent` with `--color-accent-ink`) · `--radius-pill` · 44px+
- Secondary: 1px hairline pill (`--color-rule-2`, `--color-ink`) · `--radius-pill` · 44px+

## Motion
- Character: calm; state-only transitions on `transform`, `opacity`, `border-color`, `background-color`; under `prefers-reduced-motion: reduce` everything ends at once.

## Exports
`src/tokens.css` and `src/base.css` imported by `src/styles/main.css`.
