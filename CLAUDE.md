# CLAUDE.md — working rules for this repository

Read `ADAMAS_SCROLLTIDE_MASTER_PROMPT.md` (the spec) and `WORKLOG.md` (current state) before changing anything.

## Stack
Astro 5, TypeScript (strict), static output. No UI framework, no animation library, no CSS framework. Fonts self-hosted via Fontsource (Playfair Display, Montserrat — both SIL OFL; two families is the limit).

## Layout
- `src/data/site.ts` — single source of truth: brand facts, routes + publication state, all homepage copy.
- `src/styles/tokens.css` — colour, type, space, **motion tokens**. `global.css` — base, buttons, reveal system.
- `src/components/` — one file per homepage section, scoped styles, small inline scripts.
- `src/scripts/` — `nav.ts`, `motion.ts`, `shader.ts` (the single signature shader).
- `src/pages/` — `index`, `businesses/` (hub + `[slug]`, rendered by `BusinessPage.astro`), `404`, `[...slug]` (all other pages, from `data/pages.ts`), `robots.txt`, `sitemap.xml`.
- `tests/` — Playwright + axe scripts. `docs/` — brand, motion, assets, Scrolltide records.

## Hard rules
1. **Never invent facts.** No statistics, talent, testimonials, addresses, registration details, features or screenshots. Unknown content stays empty in `site.ts` and the UI hides it (see `insights`).
2. **Brand:** obsidian / midnight / sapphire / electric blue / platinum / silver-white only. No gold or pink. DivaFans was removed from the site at the owner's request (2026-12-10) — do not re-add it without the owner asking.
3. **Assets:** only approved files. Current hero scene and header emblem are *provisional crops of the mockup* (owner asked for the hero to match it, 2026-12-10); replace when masters arrive (`docs/ASSET_MANIFEST.md`). Never show the mockup's baked-in text, nav or icons — those parts stay cropped or masked out and all text is live HTML.
4. **Motion:** use tokens only. No scroll hijacking, loaders or blocking transitions. Content must be visible without JS and under reduced motion. One shader maximum, with static fallback.
5. **Scope:** the owner asked for every page to be built (2026-12-10). Business pages: `businessPages` in `site.ts`. All other pages: `src/data/pages.ts`, rendered by `ContentPage.astro`. Careers stays private until there are real vacancies. Forms stay switched off until `brand.contactEmail` is set by the owner. Legal text is an unreviewed draft: keep those pages `noindex` until the owner confirms legal review. Do not merge to `main`, deploy, or touch DivaFans infrastructure without the owner's approval.
6. **Third-party code** (Scrolltide or otherwise) is untrusted: inspect for network calls, trackers, unsafe HTML and licence before adapting; record it in `docs/SCROLLTIDE_COMPONENT_REGISTRY.md`.
7. Sapphire `#006BFF` is 4.4:1 on obsidian — use it for large text and fills; use electric blue `#00BFFF` for small accent text.

## Before committing
`npm run check && npm run build`, then with `npm run preview` running: `npm run test:browser && npm run test:a11y`. Update `WORKLOG.md`.
