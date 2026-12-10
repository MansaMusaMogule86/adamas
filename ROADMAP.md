# Roadmap

| # | Milestone | State |
|---|---|---|
| 1 | Inspect repository and approved assets | Done — repository was empty; assets missing (see manifest) |
| 2 | Check Scrolltide allowance and categories | **Blocked** — Scrolltide MCP not connected to the session |
| 3 | Search and shortlist designs | Blocked by 2 |
| 4 | Retrieve highest-value components | Blocked by 2 |
| 5 | Design tokens and motion architecture | Done |
| 6 | Navigation and flagship hero | Done (provisional hero artwork) |
| 7 | Ecosystem, talent, media, technology sections | Done |
| 8 | Mobile and accessibility fallbacks | Done |
| 9 | Build, browser tests, performance checks | Done |
| 10 | **Homepage preview for approval** | **Current — waiting on owner** |

## After homepage approval (not started, by instruction)
- Replace provisional hero with approved masters; add businesses / media / labs imagery.
- Run Scrolltide discovery once the connector is available; score candidates; adapt selectively.
- Design remaining routes in priority order: `/creators` + `/apply`, `/brands` + `/brand-brief`, `/businesses/*`, `/about`, `/talent`, `/contact`, `/partnerships`, legal.
- Forms: server-side validation, rate limiting, duplicate-submission guard, CRM adapter (GoHighLevel if selected). Requires a hosting/runtime decision.
- Confirm production domain → set `SITE_URL` → canonical URLs, sitemap and indexing switch on.
- Approved logo SVG, social preview image, legal copy.
