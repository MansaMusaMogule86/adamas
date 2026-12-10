# Scrolltide design selection

Discovery was run against the Scrolltide MCP on 2026-12-10. Everything below comes from real tool results; scores are this project's judgement, not Scrolltide data.

## Allowance (`my_plan`)
- Plan: Yearly, includes the whole library, access until 9 December 2027.
- Daily limit: 40 different items per 24 h. Opened before this work: 1. After: **4** (3 opened here). Remaining today: 36.
- No upgrade was purchased and no limit was bypassed.

## Categories (`list_categories`)
| Kind | Categories (item count) |
|---|---|
| component | 3D 27, Background 10, Button 20, Card 58, Input 10, Loader 4, Navigation 6, Text 5 |
| section | CTA 2, Contact 4, Features 4, Footer 20, Pricing 1 |
| shader | 3D 15, ASCII 5, Aurora 10, Dither 5, Flame 5, Glass 5, Gradient 31, Grain 21, Halftone 15, Light 10, Lines 15, Metal 10, Pattern 10, Swirl 10, Voronoi 10 |
| template | 3D Website 29, Hero Section 101, Landing Page 54 |
| UI screen | Commerce 2, Dashboard 10, Finance 4, Health 3, Media 1, People 1, Projects 1, Property 1 |

## Searches (`search_library`, 18 queries)
By category: shader Metal, Glass, Light, Voronoi; component Navigation, Text; section Footer, CTA, Features. By keyword: luxury, cinematic, editorial, gallery, sticky, parallax, showcase, transition, mask. Roughly 150 results reviewed from descriptions only (no allowance used).

Every item is a React rebuild prompt (most Vite, several Tailwind). This repository is Astro with no UI framework, so nothing is installed as-is: each retrieved item is re-implemented in Astro/vanilla TypeScript and treated as untrusted source.

## Scoring matrix
1–5 per criterion. Weights: brand 25 %, visual 20 %, mobile 20 %, performance 15 %, accessibility 10 %, implementation complexity 10 % (5 = simple).

| Item | Slug | Kind | Brand | Visual | Mobile | Perf | A11y | Cx | Score | Decision |
|---|---|---|---|---|---|---|---|---|---|---|
| Focus Reveal | `focus-reveal` | component / Text | 4 | 4 | 5 | 5 | 4 | 5 | **4.45** | **Retrieved, adapted** — Media heading |
| Cobalt Chrome | `mercury-cobalt` | shader / Metal | 5 | 5 | 4 | 3 | 4 | 4 | **4.30** | **Retrieved, adapted** — signature shader |
| Wordmark Bleed | `wordmark-bleed` | section / Footer | 4 | 5 | 3 | 5 | 4 | 5 | **4.25** | **Retrieved, adapted** — footer |
| Total Eclipse | `total-eclipse` | shader / Light | 4 | 5 | 4 | 3 | 4 | 4 | **4.05** | Alternate shader — one-shader rule |
| Chrome Steel | `chrome-steel` | shader / Metal | 4 | 4 | 4 | 3 | 4 | 4 | **3.85** | Alternate shader — one-shader rule |
| Selene | `selene` | template (parallax) | 5 | 5 | 3 | 3 | 3 | 1 | **3.70** | Deferred — needs layered Earth artwork we do not have approved |
| Scroll Index | `scroll-index` | component (sticky) | 4 | 4 | 3 | 4 | 3 | 3 | **3.60** | Shortlisted, not retrieved — existing ecosystem stage already covers sticky storytelling |
| Fluted Ice | `fluted-ice` | shader / Glass | 3 | 4 | 4 | 3 | 4 | 4 | **3.60** | Alternate shader — one-shader rule |
| Spotlight Carousel | `spotlight-carousel` | component (gallery) | 3 | 4 | 4 | 4 | 3 | 3 | **3.55** | Deferred — needs approved talent imagery |
| Zenith | `zenith` | component / Navigation | 4 | 4 | 3 | 4 | 3 | 2 | **3.50** | Shortlisted, not retrieved — existing header already passes keyboard/drawer tests; swap is risk without gain |
| Hover Tabs | `hover-tabs` | component / Navigation | 3 | 3 | 2 | 5 | 3 | 4 | **3.20** | Rejected — hover-led, weak on touch |
| Zoom Reveal | `zoom-reveal` | component (sticky) | 3 | 5 | 3 | 2 | 3 | 2 | **3.15** | Rejected — needs footage; scroll-pinned |

## Rejected without scoring
- Gold, rose, pink, coral, amber and candy colour variants (`mercury-gold`, `mercury-rose`, `chrome-gold`, `chrome-rose`, `cells-candy`, `cell-coral`, `cell-amber`, …) — brand palette forbids gold and pink.
- Playful or illustrated footers and CTAs (`hill-country`, `meadow-capture`, …) — wrong register.
- Video / frame-sequence templates (`solis`, `marlin`, `sanctum`, …) — require footage or image sequences that are not approved assets.
- Dashboard/UI screens — out of scope for the homepage.

## Why only three were opened
The spec asks to shortlist before spending allowance and to adapt selectively. Three items change the homepage visibly without adding a framework; the two remaining shortlisted items (`scroll-index`, `zenith`) would replace components that already pass every test. They can be opened later if the owner wants them.
