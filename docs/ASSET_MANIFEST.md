# Asset manifest

## In the repository
| File | Route | Source | Approval | Dimensions | Size | Focal point | Alt text | Restrictions |
|---|---|---|---|---|---|---|---|---|
| `src/assets/reference/homepage-mockup.webp` | — (not served) | Supplied by owner in session, 2026-12-10 | Layout reference | 1672 × 941 | 229.5 KB | — | — | Reference only. Never use as a page background. |
| `public/images/heroes/desktop/hero-home-provisional.avif` / `.webp` | `/` ≥ 768 px | Full-width crop of mockup (x0 y80 1672×688) via `scripts/derive-hero.mjs`; the mockup's baked-in headline area is masked out in CSS | **Provisional** | 1672 × 688 | see file | Diamond, ~71 % x, 80 % y | `""` (decorative; heading carries meaning) | Low resolution — soft above ~1600 px wide. Replace with master. |
| `public/images/brand/emblem-provisional.webp` / `.avif` | header logo mark | Crop of mockup nav logo (x86 y16 104×88) | **Provisional** | 104 × 88 | small | — | `""` (name is in the link text) | Very low resolution. Replace with the logo master (SVG). |
| `public/favicon-32.png`, `public/icon-192.png`, `public/apple-touch-icon.png` | browser tab / home-screen icon | Crop of mockup hero emblem (x868 y86 640×640), via `scripts/derive-icons.mjs` | **Provisional** | 32 / 192 / 180 square | small | — | n/a | Replace with icons cut from the logo master. |
| `public/images/social/og-home.jpg` | link-preview image (Open Graph / Twitter card) | Screenshot of the live-HTML hero at 1200×630, header hidden | **Provisional** | 1200 × 630 | ~117 KB | — | set in `og:image:alt` | Re-capture when the hero artwork or copy changes. |
| `public/images/heroes/mobile/hero-home-provisional.avif` / `.webp` | `/` < 768 px | Crop of mockup (x800 y92 800×672) | **Provisional** | 800 × 672 | 43.1 / 74.0 KB | Diamond, centre | `""` | As above. |
| `public/favicon.svg` | all | Placeholder letter "A" | Placeholder | vector | <1 KB | — | — | Replace with approved mark. |

## Missing — named in the specification but not present
| Expected file | Route | Effect of absence |
|---|---|---|
| `public/images/heroes/desktop/hero-home.webp` | Home | Using provisional mockup crop |
| `public/images/heroes/mobile/hero-home.*` (mobile composition) | Home | Using provisional mockup crop |
| `public/images/heroes/desktop/hero-businesses.webp` (diamond ecosystem) | Our Businesses / homepage ecosystem | Abstract line diagram used as a stand-in |
| `public/images/heroes/desktop/hero-media.webp` (cinema camera and emblem) | Media / homepage media | Typographic frame, no image |
| `public/images/heroes/desktop/hero-labs.webp` (AI laboratory) | Labs / homepage technology | Shader + CSS fallback, no image |
| Mobile compositions for businesses / media / labs | — | — |
| ADAMAS logo (SVG, horizontal + mark) | Header, footer, favicon | Text wordmark |
| Social preview image (1200 × 630) | all | `twitter:card` is `summary`, no `og:image` |
| Approved talent profiles / category imagery | Talent | Four working-principle cards, no people shown |
| Approved editorial content | Insights | Section and nav item hidden |

When masters arrive: export AVIF + WebP at 1x/2x (desktop ≈ 1600 and 2400 px wide, mobile ≈ 800 and 1200 px), add `srcset`/`sizes` in `Hero.astro`, delete the provisional files and `scripts/derive-hero.mjs`.
