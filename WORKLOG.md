# Worklog

## Active milestone: 10 — Homepage preview for approval

**Objective:** a working, verified homepage the owner can review before any further routes are designed.

### Completed (2026-12-10)
- Inspected repository: empty, no commits on any branch. Saved the supplied master prompt to the root.
- Scaffolded Astro 5 + TypeScript on branch `claude/lucid-edison-pqbkn2`.
- Brand tokens, type scale, three-level motion tokens.
- Homepage, all sections in spec order: navigation (transparent → solid, mega menu, mobile drawer), hero, capabilities, who we are, ecosystem (sticky scroll storytelling), talent (scroll-snap gallery), media (cinematic frame), technology (signature shader + fallback), DivaFans, commercial pathways, insights (hidden — no content), closing, footer.
- Route architecture with publication states; coming-soon placeholders; custom 404; robots; sitemap; Organization JSON-LD.
- Test scripts and documentation set.
- Private live preview bundle assembled from the build (relative paths, WebP only, other-route links disabled); screenshots captured at 2x. Both live in the untracked `preview/` folder.

### Decisions
- **Production domain: `adamastalentmedia.com`** (owner, 2026-12-10), hosted on Hostinger. **Deployed 2026-12-10** with the owner's approval: `npm run build:production`, zip of `dist/` uploaded to `public_html` through the Hostinger connector (static archive deploy). Not automatic — repeat the upload after changes (hPanel Git is not connected). Verified live: homepage 200, placeholder pages 200, unknown URL 404, no failed requests. `public/.htaccess` points Apache 404s at `/404.html`.
- **DivaFans removed from the site** (owner request 2026-12-10): homepage section, business entry, mega-menu and footer links, `/businesses/divafans` placeholder. The spec's DivaFans section is intentionally not built. Ecosystem now lists five businesses.
- **Astro, no React.** Every interaction is achievable with native elements (`<details>`, `<dialog>`, scroll-snap, IntersectionObserver); nothing needs hydration.
- **No animation library.** CSS + ~3 KB of script. Scroll-linked parallax uses CSS `animation-timeline` where supported, static otherwise.
- **Hero artwork** is cropped from the supplied mockup (emblem + Earth only, no baked text) because the master `hero-home.webp` was not provided. Marked provisional everywhere.
- **Hero follows the owner's mockup** (owner feedback 2026-12-10): full-width scene, ADAMAS / Talent & Media LLC lockup, mockup supporting line, CTAs "Discover ADAMAS" + "Our Businesses", capability row in the first viewport on desktop, emblem in the header, Insights in the nav (placeholder page).
- Header emblem is a low-resolution crop of the mockup — no logo file was supplied.
- Where spec and mockup copy differ, the mockup now wins (supporting line, "Brand Ventures", "Creator Ecosystem").
- Desktop navigation switches to the drawer below 1360 px (wider logo + Insights).
- **Ecosystem inactive items are not dimmed** — dimming failed contrast; active state uses a rule + colour instead.
- **Previews are noindex** until `SITE_URL` is set; no domain was invented.
- Business descriptions state focus only; none is labelled live or planned because status was not supplied.

### Verification — re-run after the Scrolltide adaptations (lab, this container, headless Chromium 1243, local preview server)
- `astro check`: 0 errors, 0 warnings, 0 hints. `astro build`: 21 pages.
- `tests/browser.mjs`: 21/21 — widths 320/375/390/430/768/1024/1440/1920 (no overflow, hero CTAs in first viewport, no clipped text, no console errors), keyboard (skip link, mega menu, Escape), drawer focus trap, header scroll state, ecosystem scroll activation, shader live, reduced motion, WebGL disabled, JavaScript disabled.
- `tests/a11y.mjs` (axe-core, WCAG 2.0–2.2 A/AA + best practice): 0 violations on 6 states. One rule per page needs manual review (contrast of gradient-filled headings — checked by eye; axe cannot compute it).
- Lighthouse 12 (simulated throttling, localhost — lab proxies, **not** field data):
  - Mobile: Performance 100, Accessibility 100, Best Practices 100, SEO 66; LCP 1.7 s, CLS 0, TBT 0 ms, FCP 1.0 s, 140 KB transferred.
  - Desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 66; LCP 0.4 s, CLS 0, TBT 0 ms.
  - SEO 66 has a single cause: the preview is intentionally `noindex`. Not re-measured with `SITE_URL` set.
- INP cannot be measured in the lab; TBT 0 ms is the available proxy.
- Shader is now WebGL 2 and heavier per pixel than the original; DPR is capped at 1 to compensate. Frame rate on real phones is unmeasured.
- Not tested: real devices, Safari/Firefox, screen readers, shader GPU/memory profiling on low-end mobile.

### Favicon and link preview (2026-12-10)
- Owner reported the shared link showing only the bare domain. Cause: no `og:image`, and the only icon was an SVG, which messaging apps do not use.
- Added PNG icons (32, 192, apple-touch 180) and a 1200×630 share image; `og:image` (+ width/height/alt) and `twitter:card` `summary_large_image` are emitted when `SITE_URL` is set. Both are provisional crops/captures of the mockup art (see asset manifest).
- Re-run: `astro check` 0/0/0, build 21 pages, browser 21/21, axe 0 violations on 6 states.

### Business pages (2026-12-10)
- Owner asked for the pages in the "Our Businesses" menu to be developed. Built `/businesses` (hub) and `/businesses/{talent,media,labs,ventures,intelligence}` from one template (`BusinessPage.astro`) with original line motifs (`BusinessMotif.astro`); all six are now `active` (indexable, in the sitemap).
- Copy is in `businessPages` (`site.ts`). Talent/Media/Labs reuse the homepage pillars; Ventures and Intelligence pillars and all "approach" statements were **drafted here and need the owner's review**. No clients, numbers, case studies, products or imagery are shown; each page says that work will be published once approved.
- Calls to action point to `/apply`, `/brand-brief`, `/partnerships`, `/contact`, which are still placeholders.

### Remaining pages (2026-12-10)
- Owner asked for all missing pages. Built from `src/data/pages.ts` + `ContentPage.astro`: About, Talent Network, For Creators, For Brands, Partnerships, Insights, Contact, Creator Application, Brand Brief, Legal hub, Privacy, Terms, Cookies. Careers remains private (no vacancies supplied).
- **Forms are switched off** (owner: no inbox address yet). Fields are shown disabled with a notice. Setting `brand.contactEmail` in `site.ts` turns all three on; they then open the visitor's email app (no server, nothing stored).
- **Legal pages are plain-language drafts** written here from how the site behaves (no cookies, analytics or third-party requests). Not reviewed by a lawyer; no governing law or company address is stated because none was supplied. They are `noindex`.
- Talent Network and Insights show honest empty states (no profiles or articles exist); Insights is `noindex` while empty.
- Copy on these pages reuses homepage wording where it exists; the rest was drafted here and needs the owner's review. No people, clients, numbers or case studies appear.

### Blockers
1. Scrolltide: resolved. Discovery run 2026-12-10; three items retrieved and adapted (shader `mercury-cobalt`, `focus-reveal`, `wordmark-bleed`); 4 of 40 daily items used. Scrolltide commercial-use terms still to be confirmed by the owner (no licence text in the prompts).
2. **Approved assets missing** — see `docs/ASSET_MANIFEST.md`.
3. `divafans.io` is not reachable from this environment — DivaFans features/screenshots could not be verified, so none are shown.
4. Production domain, publication state of each business, and legal copy are unknown.

### Next action
Owner reviews the homepage preview. Expansion is stopped until approval.
