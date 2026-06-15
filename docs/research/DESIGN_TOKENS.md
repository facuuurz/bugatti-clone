# BUGATTI.com — Design Tokens (extracted from computed CSS)

## Stack (original)
- SvelteKit (`_app/immutable`), Tailwind CSS, Melt UI (dialog for mega-menu), imgix for images/video.
- Body `bg-black`, lang en.

## Colors
| token | value | usage |
|---|---|---|
| black | `#000000` / `oklch(0 0 0)` | page background |
| white | `#FFFFFF` / `oklch(1 0 0)` | primary text, headings |
| grey (muted) | `#999999` / `oklch(0.665 0 0)` | secondary/eyebrow body text |
| grey-light | `#E1E1E1` / `oklch(0.902 0 0)` | some labels |
| grey-dark/30 | `rgba(63,63,63,0.3)` | footer background |
| bugatti blue | `#004BFA` / `oklch(0.49 0.26 264)` | accent (rare, e.g. focus/hover bg) |
| overlay | `rgba(0,0,0,0.8)` | scrim on cards/menu |

## Fonts (self-hosted woff2, /fonts/)
- **Bugatti Display** (`BUGATTIDisplay-Regular.woff2`, 400) → big section headings. Tailwind `font-bug-display`. Sizes: `text-4xl` (36px) mobile → `xl:text-6xl` (60px), line-height ~1.0.
- **Bugatti Text Regular/Bold** (`BUGATTIText-Regular.woff2` 400, `BUGATTIText-Bold.woff2` 700) → nav, body, footer links. Tailwind `font-bug-text` (default sans).
- **Bugatti Monospace** (`BUGATTIMonospace-Regular.woff2`, 400) → eyebrows, buttons, small UPPERCASE labels. Tailwind `font-bug-monospace`. 12px / line 16px, letter-spacing ~1.2px, uppercase.
- ⚠️ These are **proprietary licensed fonts** downloaded from bugatti.com/fonts. Used here for fidelity replication only.

## Header / Nav
- `absolute inset-x-0 top-0 z-50` (absolute, NOT fixed — scrolls away with page).
- padding `36px 48px`, height ~104px, `bg-gradient` (top→transparent black gradient overlay).
- Layout: `flex items-center justify-between`. Left = Menu button (hamburger icon + "Menu" text, Monospace uppercase tracking-widest). Center = "BUGATTI" wordmark (Display). Right = "Store" + cart icon.
- Menu button hover: `hover:bg-white/20 rounded-sm`.

## Buttons (pill)
- Monospace 12px, letter-spacing 1.2px, UPPERCASE, padding `12px 24px`, border `0.8px solid #fff`, `border-radius: 9999px`, transparent bg, white text, height 42px.
- Hover: fills (bg white / text black) — to confirm; default replicate invert on hover.

## Section headings (h3)
- `font-bug-display`, `text-4xl xl:text-6xl` (36→60px), weight 400, white, line-height 1.0.
- Eyebrow labels: Monospace 12px uppercase, letter-spacing ~1.2px, color #e1e1e1/#999.

## Eyebrow / body small
- Monospace 12px / 16px line, color `#999`.

## Footer
- bg `rgba(63,63,63,0.3)` over black. Text Bugatti Text Regular 16px white; column titles Monospace uppercase tracking-widest grey; links Text Regular ~16px white with hover.
- 4 columns + bottom bar (copyright, legal links, language EN/FR, social icons).

## Radii / spacing
- Pills: full (9999px). Cards: small radius (~2–4px) or 0. Section side padding desktop ~48px.
</content>
