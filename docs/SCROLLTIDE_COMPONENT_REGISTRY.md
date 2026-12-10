# Component registry

Three Scrolltide items were retrieved on 2026-12-10 and adapted (see `SCROLLTIDE_DESIGN_SELECTION.md`). All other rows are **original code written for this repository**.

| Slot | Scrolltide item / slug / category | Retrieval | Provenance | Component path | Route | Dependencies | Licence | Mobile fallback | Accessibility | Performance | Verified by |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Navigation | — | none | original | `src/components/Header.astro`, `src/scripts/nav.ts` | all | none | project | `<dialog>` full-screen drawer below 1100 px | native disclosure + modal focus trap, Escape, `aria-current`; no-JS footer-nav link | no scroll listener (IO sentinel) | browser.mjs (keyboard, drawer), axe |
| Hero | — | none | original | `src/components/Hero.astro` | `/` | none | project | separate mobile crop above copy; CTAs full width | decorative image `alt=""`, real `<h1>`; reduced motion = static | CSS only; AVIF preload; LCP 1.7 s mobile lab | browser.mjs (8 widths), Lighthouse |
| Capabilities | — | none | original | `Capabilities.astro`, `Icon.astro` | `/` | none | project | stacked rows | list semantics, decorative icons hidden | static | browser.mjs, axe |
| Who we are | — | none | original | `WhoWeAre.astro` | `/` | none | project | single column | heading hierarchy | L2 reveal only | axe |
| Ecosystem storytelling | — | none | original | `Ecosystem.astro` | `/` | none | project | sticky stage removed below 900 px; natural vertical flow | ordered list; diagram `aria-hidden`; no opacity dimming | one IntersectionObserver | browser.mjs (activation), axe |
| Talent gallery | — | none | original | `Talent.astro` | `/` | none | project | touch scroll-snap; buttons hidden | focusable labelled region; buttons have names and disabled states | native scrolling | browser.mjs, axe |
| Media frame + focus heading | Focus Reveal / `focus-reveal` / component · Text | retrieved (prompt) | adapted: measured-box focus frame re-written in vanilla TS; React, demo harness and Google Fonts link dropped | `Media.astro` | `/` | none | Scrolltide plan (see note) | blur scales with font size | heading is live text; frame `aria-hidden`; no JS or reduced motion = all words sharp, no frame | CSS transitions; timer runs only while on screen and tab visible | browser.mjs, axe, screenshots |
| Technology shader | Cobalt Chrome / `mercury-cobalt` / shader · Metal | retrieved (component_code) | adapted GLSL: palette retuned to brand, octaves reduced, unused library and blur pass removed, React wrapper replaced | `Technology.astro`, `src/scripts/shader.ts` | `/` | WebGL 2 (optional) | Scrolltide plan (see note) | same; DPR capped 1, ~30 fps | canvas `aria-hidden`; reduced motion = single frame | lazy-imported; `low-power` context; paused off-screen and when tab hidden; context loss handled; CSS fallback | browser.mjs (live + WebGL-disabled) |
| DivaFans showcase | — | none | original | `DivaFans.astro` | `/` | none | project | single column | external link announces new tab | static | axe |
| Commercial pathways | — | none | original | `Pathways.astro` | `/` | none | project | stacked, full-width CTAs | independent headings + CTAs | static | browser.mjs, axe |
| Insights | — | none | original | `Insights.astro` | `/` | none | project | — | — | renders nothing while empty | build |
| Closing + footer | Wordmark Bleed / `wordmark-bleed` / section · Footer | retrieved (prompt) | adapted idea only: oversized live-text wordmark cropped by the bottom edge with a glow; fixed 1600×900 scaled canvas replaced by fluid CSS; placeholder studio copy not used | `Closing.astro`, `Footer.astro` | all | none | Scrolltide plan (see note) | fluid `vw` sizing | wordmark `aria-hidden` (brand name already present as text); footer `nav` landmark | static CSS | browser.mjs, axe, screenshots |

## Inspection of retrieved code
All three were read in full before use. Findings: no network requests, trackers, remote scripts, `eval`, or unsafe HTML in the component code. Two prompts' demo pages load Inter from Google Fonts — not used. Only dependency is React — not used. The prompts instruct the reader to reproduce them exactly and scaffold a Vite/React app; those instructions were not followed (project rule: adapt, do not install). The upstream shader had no context-loss handling and requested a high-performance GPU at DPR 2; both changed here.

**Licence note:** none of the retrieved prompts contains licence or attribution text. Use is under the account's Scrolltide plan ("included in your plan"). Source comments credit Scrolltide and the slug. The owner should confirm Scrolltide's commercial-use terms before production.

Third-party runtime code shipped: adapted Scrolltide shader GLSL and focus-frame logic as described above; no packages. Fonts: Playfair Display and Montserrat (SIL Open Font License 1.1) via Fontsource, self-hosted. Dev-only: Astro, TypeScript, sharp, axe-core.
