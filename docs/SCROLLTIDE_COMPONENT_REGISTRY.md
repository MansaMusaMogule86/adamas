# Component registry

No Scrolltide items have been retrieved (connector unavailable — see `SCROLLTIDE_DESIGN_SELECTION.md`). Every row below is **original code written for this repository**; the Scrolltide columns are intentionally empty rather than filled with invented names.

| Slot | Scrolltide item / slug / category | Retrieval | Provenance | Component path | Route | Dependencies | Licence | Mobile fallback | Accessibility | Performance | Verified by |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Navigation | — | none | original | `src/components/Header.astro`, `src/scripts/nav.ts` | all | none | project | `<dialog>` full-screen drawer below 1100 px | native disclosure + modal focus trap, Escape, `aria-current`; no-JS footer-nav link | no scroll listener (IO sentinel) | browser.mjs (keyboard, drawer), axe |
| Hero | — | none | original | `src/components/Hero.astro` | `/` | none | project | separate mobile crop above copy; CTAs full width | decorative image `alt=""`, real `<h1>`; reduced motion = static | CSS only; AVIF preload; LCP 1.7 s mobile lab | browser.mjs (8 widths), Lighthouse |
| Capabilities | — | none | original | `Capabilities.astro`, `Icon.astro` | `/` | none | project | stacked rows | list semantics, decorative icons hidden | static | browser.mjs, axe |
| Who we are | — | none | original | `WhoWeAre.astro` | `/` | none | project | single column | heading hierarchy | L2 reveal only | axe |
| Ecosystem storytelling | — | none | original | `Ecosystem.astro` | `/` | none | project | sticky stage removed below 900 px; natural vertical flow | ordered list; diagram `aria-hidden`; no opacity dimming | one IntersectionObserver | browser.mjs (activation), axe |
| Talent gallery | — | none | original | `Talent.astro` | `/` | none | project | touch scroll-snap; buttons hidden | focusable labelled region; buttons have names and disabled states | native scrolling | browser.mjs, axe |
| Media frame | — | none | original | `Media.astro` | `/` | none | project | frame height becomes auto | heading is live text | one CSS sweep on reveal | axe |
| Technology shader | — | none | original GLSL | `Technology.astro`, `src/scripts/shader.ts` | `/` | WebGL 1 (optional) | project | same; DPR capped 1.5, ~30 fps | canvas `aria-hidden`; reduced motion = single frame | lazy-imported (3.3 KB); paused off-screen and when tab hidden; context-loss handled; CSS fallback | browser.mjs (live + WebGL-disabled) |
| DivaFans showcase | — | none | original | `DivaFans.astro` | `/` | none | project | single column | external link announces new tab | static | axe |
| Commercial pathways | — | none | original | `Pathways.astro` | `/` | none | project | stacked, full-width CTAs | independent headings + CTAs | static | browser.mjs, axe |
| Insights | — | none | original | `Insights.astro` | `/` | none | project | — | — | renders nothing while empty | build |
| Closing + footer | — | none | original | `Closing.astro`, `Footer.astro` | all | none | project | stacked | footer `nav` landmark | static | axe |

Third-party runtime code shipped: **none.** Fonts: Playfair Display and Montserrat (SIL Open Font License 1.1) via Fontsource, self-hosted. Dev-only: Astro, TypeScript, sharp, axe-core.
