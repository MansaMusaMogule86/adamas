# ADAMAS Talent & Media — website

**Beyond Influence.** Corporate site for ADAMAS Talent & Media LLC. Astro 5 + TypeScript, static output, zero framework runtime.

Status: **homepage built and awaiting approval.** The other 21 routes are honest "in preparation" placeholders (noindex) or not generated. Nothing is deployed.

```bash
npm install
npm run dev          # http://localhost:4321
npm run check        # astro check (typecheck)
npm run build        # static build to dist/
npm run preview      # serve dist/
npm run test:browser # responsive, keyboard, reduced-motion, WebGL-off, no-JS checks (needs preview running + Playwright)
npm run test:a11y    # axe-core WCAG A/AA audit (needs preview running + Playwright)
npm run assets       # re-derive provisional hero crops from the mockup
```

Set `SITE_URL` (see `.env.example`) only for the production build; without it the build is a non-indexable preview.

Start with `CLAUDE.md`, then `WORKLOG.md` and `docs/`.
