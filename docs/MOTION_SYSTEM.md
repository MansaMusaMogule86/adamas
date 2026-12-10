# Motion system

Tokens live in `src/styles/tokens.css`. Use tokens; do not hard-code durations or curves.

| Token | Value | Use |
|---|---|---|
| `--dur-1` | 160 ms | L1 hover/focus feedback |
| `--dur-2` | 320 ms | L1 state changes (header, menu, buttons) |
| `--dur-3` | 720 ms | L2 editorial reveals |
| `--dur-4` | 1400 ms | L3 signature moments |
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | default |
| `--ease-expo` | `cubic-bezier(.16,1,.3,1)` | reveals, signature |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | sweeps |
| `--stagger` | 90 ms | per-item delay (`--i` × stagger) |
| `--delay-base` | 80 ms | first step of the hero sequence |
| `--reveal-y` | 1.75 rem | reveal travel |

## Levels
- **Level 1 — interface feedback.** Button arrow nudge, link underline draw, header solid state, mega menu and drawer entry. Everywhere.
- **Level 2 — editorial reveals.** `data-reveal` (fade + rise) and `data-reveal="line"` (rule draws). One shared IntersectionObserver in `src/scripts/motion.ts`; reveals once, then unobserved.
- **Level 3 — signature.** Only three places: the hero load sequence (artwork rises from the horizon via `clip-path`, copy lines follow), the ecosystem sticky stage, and the technology shader. Do not add a fourth without removing one.

## Rules
- No scroll hijacking, no smooth-scroll libraries, no loading screens, no blocking transitions, no continuously spinning logo.
- Content is visible by default. `data-reveal` only hides content when `html.js` is present, so no-JS and failed-script cases show everything.
- `prefers-reduced-motion: reduce` collapses all animation/transition durations, shows reveal content immediately, disables parallax, and renders the shader as one static frame.
- Animate `transform`, `opacity`, `clip-path` only.
- Hero parallax uses CSS `animation-timeline: view()` behind `@supports`; browsers without it get a static image. No scroll listeners anywhere.
- Animation dependencies: none.

## Shader budget (`src/scripts/shader.ts`)
One shader on the site: liquid-metal height field adapted from Scrolltide Cobalt Chrome. WebGL 2, single full-screen triangle, no textures, 4D value noise (7 octaves per height sample, 3 samples per pixel), DPR capped at 1, ~30 fps, 28 s seamless loop.
- Loaded on demand when the section is within 600 px of the viewport.
- Device pixel ratio capped at 1; frames throttled to ~30 fps; `powerPreference: 'low-power'`.
- Paused when off-screen (IntersectionObserver) and when the tab is hidden.
- `webglcontextlost` → stop and reveal CSS fallback; `webglcontextrestored` → rebuild.
- `dispose()` releases observers, listeners, buffer and program.
- Never required for navigation, forms or reading content.
- **Not yet measured:** GPU time, memory and frame rate on real low-end phones. If it regresses there, ship the CSS fallback only.
