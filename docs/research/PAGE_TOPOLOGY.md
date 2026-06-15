# BUGATTI.com Home — Page Topology & Behaviors

Page is `bg-black`, single scroll container (native scroll, no Lenis/Locomotive detected). Header is `absolute` (scrolls away). Every top-level section is wrapped in:
`transition-all duration-700 ease-out` toggling `opacity-0 blur-2xl` → `opacity-100 blur-0` on enter-viewport (IntersectionObserver scroll-reveal = the signature motion).

## Sections (top → bottom)
1. **Header** (absolute overlay): Menu / BUGATTI / Store+cart.
2. **Hero — F.K.P. Hommage** → `/en/solitaire/fkp-hommage`. Full-viewport `<video>` bg (fkp-hommage-launchfilm, red Veyron driving, autoplay/loop/muted). Centered: Veyron signature SVG logo, "F.K.P. HOMMAGE" (Display, huge), eyebrow "HONORING THE VEYRON AND ITS VISIONARY CREATOR", pill button "WITNESS THE LEGEND". Dark scrim.
3. **Hero — Solitaire** → `/en/solitaire/overview`. Full-viewport `<video>` bg (solitaire-brouillard). Centered: "Solitaire" script wordmark SVG, eyebrow "ROOTED IN TRADITION. BUILT TO LEAVE A LEGACY.", pill "DISCOVER THE PROGRAMME SOLITAIRE".
4. **La Maison BUGATTI**: h3 + 3-col card grid. Cards: image (4:5-ish) + title + "LEARN MORE":
   - Discover BUGATTI (château + cars) → /en/about/discover-bugatti
   - Our History (blue Type 35) → /en/classic-icons/historic-models
   - Careers at BUGATTI (worker) → /en/about/careers
5. **Quote band**: full-width script SVG "If comparable, it is no longer Bugatti." (Ettore Bugatti), centered on black.
6. **Our Hyper Sports Cars**: h3 + 2-col grid of 6 model cards (4:5 portrait). Each card: media (video for Tourbillon/Mistral/Bolide, image for Chiron/Divo/Centodieci) + eyebrow + script wordmark PNG + "LEARN MORE":
   - Tourbillon — "TIMELESS ELEGANCE AND SPEED" → /en/models/tourbillon
   - W16 Mistral — "INSPIRED BY A LEGENDARY WIND" → /en/models/w16-mistral
   - Bolide — "LA PUR SANG DES AUTOMOBILES" → /en/models/bolide
   - Chiron — "FACETS OF PERFORMANCE" → /en/models/chiron
   - Divo — "MODERN COACHBUILDING AT ITS BEST" → /en/models/divo
   - Centodieci — "REMINISCENCE OF AN ICON" → /en/models/centodieci
7. **BUGATTI Sur Mesure**: h3 + subtitle "The pinnacle of automotive engineering and ultra-luxury lifestyle." Then split feature: image left (gloved hands painting EB macaron) + right text "HERITAGE, CRAFTSMANSHIP AND INNOVATION" + body "At BUGATTI, we translate our customers' visions to create unique pieces of personalized automotive art." + "LEARN MORE ABOUT SUR MESURE". → /en/about/sur-mesure
8. **BUGATTI Live**: h3 + social feed grid (Flockler/Instagram) — 2+ cards w/ play button + like/comment counts (e.g. 32K/152, 95K/284).
9. **Footer** (`bg-grey-dark/30`): 4 link columns (Hyper Sports Cars / La Marque / Lifestyle / Customer Service) + bottom bar: © 2026 BUGATTI Automobiles S.A.S., legal links, Language EN/FR, social icons (LinkedIn, Instagram, X, YouTube, Facebook).

## Interaction models
- Scroll-reveal (IntersectionObserver) fade+blur per section — PRIMARY motion.
- Video heroes: autoplay muted loop, object-cover full bleed.
- Card hover: media zoom + "Learn more" reveal (the `group-hover:opacity-100 sm:opacity-0` pattern on hero overlay button).
- Menu: Melt UI dialog → full mega-menu (white panel left with categories Current/Contemporary/Classic + model cards right over red backdrop).
- Header: absolute, no scroll-state change (scrolls away naturally).
- Reduced motion: must disable reveal/parallax, keep content visible.
</content>
