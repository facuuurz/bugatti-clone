# BUGATTI.com Home — Clone Fidelity Report

Stack: Next.js 16 + React 19 + Tailwind v4 (from JCodesMore template).
Original stack: SvelteKit + Tailwind + Melt UI + imgix.

## Per-section fidelity (estimated)

| # | Section | Fidelity | Notes |
|---|---------|---------:|-------|
| 1 | Header / Nav | ~95% | Layout, gradient, fonts, Menu/Store exact. Hamburger & cart glyphs are redrawn (not Bugatti's exact SVGs). |
| 2 | Hero — F.K.P. Hommage | ~88% | Real video + real Veyron signature SVG + exact copy + pill. Same source film, but compressed (av1, 1280w) and the visible frame/timing differs from the original capture. |
| 3 | Hero — Solitaire | ~92% | Real video, real wordmark SVG, exact copy. Near-exact. |
| 4 | La Maison BUGATTI | ~93% | 3 real images, exact titles/links/hover-zoom. Card aspect ratio approximated. |
| 5 | Quote band | ~97% | Real "If comparable…" SVG, inverted to white, centered. |
| 6 | Our Hyper Sports Cars | ~90% | All 6 real cards, real teaser videos (Tourbillon/Mistral/Bolide), real wordmark PNGs, eyebrows, learn-more reveal. Wrapper gradient panel + spacing approximated. |
| 7 | BUGATTI Sur Mesure | ~92% | Real macaron image, split layout, exact copy. |
| 8 | BUGATTI Live | ~70% | Visual pattern (cards, play buttons, like/comment counts) faithful, but **content is mocked** — see gaps. |
| 9 | Footer | ~96% | All 4 columns, every link, legal row, language, socials — near pixel-perfect. |
| — | Motion system | ~88% | Signature fade+blur scroll-reveal (700ms ease-out), in-view video autoplay, hover zoom, reduced-motion, GPU transform/opacity. Exact IO thresholds may differ slightly. |

**Overall: ~88–90%.**

## What could NOT be replicated 1:1 (the real ceiling)

1. **BUGATTI Live feed** — the original is a live Flockler/Instagram embed (real posts, real like counts, session-dynamic). The Instagram media is third-party/licensed and served via `media-api.flockler.com`. Replicated as a static visual mock using model imagery + plausible counts. **Biggest gap.**
2. **Proprietary fonts** — Bugatti Display/Text/Monospace woff2 were downloaded from the live site and used for visual fidelity. They are **licensed** and could not legally ship in a real product; a public clone would substitute a similar geometric/mono pairing (lowering type fidelity).
3. **Exact video assets/quality** — same source clips, but re-encoded (av1, 900–1280px, 2 Mbit) to keep the repo light. The original streams higher-res/adaptive, and start frames differ.
4. **Mega-menu depth** — the original menu has multi-level categories (Current / Contemporary / Classic) each expanding to many model cards over a red hero-video backdrop. Built a representative single-level version.
5. **Server-side / localization** — EN↔FR routing, geo handling, and the Usercentrics cookie-consent layer (EU) are not reproduced; legal/consent links are mocked.
6. **imgix responsive pipeline** — original serves per-DPR/per-breakpoint variants on the fly; clone uses fixed downloaded assets.
7. **Exact micro-interactions** — subtle nav hover treatments and the gradient panel behind the models grid are approximated, not measured frame-by-frame.

## Not applicable
- No 3D/WebGL configurator on the home page itself, so none was needed (those live on deeper model/configurator routes).

## Accessibility / audit fixes applied
- Visible `:focus-visible` rings (site strips outlines); skip-link; `sr-only` h1; semantic h2/h3 hierarchy.
- Decorative icons `aria-hidden`; icon-only buttons `aria-label`d; background `<video>` `aria-hidden` + `tabIndex=-1`.
- `prefers-reduced-motion` disables reveal/animation; animations limited to transform/opacity (no `transition: all`).
- `color-scheme: dark`, `theme-color`, `overscroll-contain` on menu, `touch-action: manipulation`.
- Local fonts via `next/font/local` with `display: swap`; images via `next/image`.

Build: `npm run build` ✓ clean. Verified at 1440 / 768 / 390.
