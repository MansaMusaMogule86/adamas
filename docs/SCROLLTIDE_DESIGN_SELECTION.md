# Scrolltide design selection

**Status: not performed.** The Scrolltide MCP server was not connected to the working session on 2026-12-10, so `my_plan`, `list_categories`, `search_library` and `get_prompt` could not be called.

| Measure | Value |
|---|---|
| Items discovered | 0 |
| Items shortlisted | 0 |
| Items retrieved | 0 |
| Allowance remaining | Unknown — `my_plan` not callable |

No item names, slugs, categories or scores are recorded because none were observed. Nothing in this repository is derived from Scrolltide.

## What was done instead
Per the specification's fallback ("If MCP is unavailable, report failure and continue with approved assets and existing frontend capabilities"), every interaction was written from scratch. See `SCROLLTIDE_COMPONENT_REGISTRY.md` for the slot-by-slot record.

## When the connector is available
Scoring matrix to apply to real candidates (1–5 each): brand compatibility 25 %, visual sophistication 20 %, mobile usability 20 %, performance 15 %, accessibility 10 %, implementation complexity 10 %.

Slots worth searching, in priority order, with the bar a candidate must clear to replace the current implementation:

| Slot | Current implementation | A Scrolltide item must… |
|---|---|---|
| Cinematic hero | CSS mask-rise + line reveal + scroll-timeline parallax | beat it without a JS animation runtime on the LCP path |
| Scroll storytelling | Sticky stage + IntersectionObserver | add real value without scroll hijacking; degrade to vertical flow on mobile |
| Shared navigation | `<details>` mega menu + `<dialog>` drawer | keep native keyboard/focus behaviour |
| Editorial gallery | Scroll-snap rail | stay touch-native and keyboard reachable |
| Technology shader | Original "facet field" GLSL | offer metallic/refraction quality with pause-offscreen, context-loss handling and clear licence |
| Product showcase | Neutral DivaFans panel | only relevant once real screenshots exist |
| Page transitions | None | be non-blocking (View Transitions API preferred) |
| Footer | Static | probably not worth allowance |
