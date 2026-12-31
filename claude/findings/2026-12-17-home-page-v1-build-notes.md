# Home page v1 — build notes (2026-12-17)

## What was built
Custom sections (all prefixed `qs-`, all editable in the Shopify theme editor):

| Section file | What it is |
|---|---|
| `sections/qs-hero.liquid` | Headline + bottle switcher (Original, Spicy, Gold, Grand Reserve) with add to cart |
| `sections/qs-marquee.liquid` | Scrolling ticker |
| `sections/qs-story.liquid` | "Low & slow" story: pinned smoker dial counts hours and temperature per step |
| `sections/qs-heat.liquid` | "Pick your heat": sauce tabs, heat meter, heat scale |
| `sections/qs-rub-finder.liquid` | Rub finder by protein |
| `sections/qs-trio.liquid` | Three big cards (Brisket / Whole Hog / Yardbird collections) |
| `sections/qs-product-grid.liquid` | Product grid from any collection (used for kits, gifts, tools, merch) |
| `sections/qs-instagram.liquid` | Tilted photo fan linking to @theqsauce |
| `sections/qs-wordmark.liquid` | Giant "Q SAUCE" wordmark above the footer |

Shared: `assets/qsauce-sections.css`, `assets/qsauce-sections.js`, `snippets/qs-buy.liquid`, `snippets/qs-product-card.liquid`, `snippets/qs-stamp.liquid`. Home layout: `templates/index.json`.

## Findings while building
- Outlined text must not use `currentColor` for the stroke when the fill is transparent (the stroke goes transparent too). Fixed in `qsauce-brand.css` and `qsauce-sections.css`.
- `overflow: hidden` on a section stops `position: sticky` inside it. Sections use `overflow: clip`.
- Product photos have white backgrounds; `mix-blend-mode: multiply` melts them into light card colours. Dark backgrounds still need a cream disc behind the bottle until cut-out images exist.
- Sauces with the same heat level overlap on the heat scale; the script fans them out.
- Dawn's `base.css` hides empty divs (`div:empty { display: none }`), which hid the hero's accent disc and dashed ring. Decorative empty elements must be spans. Fixed in `qs-hero.liquid`; found with the local mock (`4-local-mock.ps1`), which loads `base.css` like the real theme does.

## Placeholders to confirm
- Heat levels per sauce (set per block in the theme editor).
- Story copy and step hours/temperatures.
- Rub-to-protein matches ("Pork & bark" → Ole Smokey is a guess).
- No ingredient claims (no HFCS etc.) were added: they need to match the real labels first.

## Not done yet
- Collection page, product page, cart drawer are still stock Dawn (brand colours and fonts applied).
- Add to cart posts to the cart page (no ajax drawer yet).
- Not yet run against the live store: only checked with Shopify theme-check and a local mock using staging images.
