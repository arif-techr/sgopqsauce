# Home page v2 — notes (2026-12-17)

Direction: dark BBQ look (Kinder's concept video) as the base, with story pieces from the hot sauce video (ZMEU). Layout and motion ideas only; all content is Q Sauce's own.

## New in v2
- `sections/qs-header.liquid`: header with full-screen red overlay menu (replaces Dawn header in `sections/header-group.json`). Logo is set in the theme editor.
- `snippets/qs-preloader.liquid`: home page loading screen, once per browser session, pure CSS so it always clears.
- `sections/qs-hero.liquid` rewritten: headline split either side of a floating bottle, arrows, auto-rotate, glow colour per sauce, floating peppers/sparks (`snippets/qs-decor.liquid`, original SVGs).
- `sections/qs-manifesto.liquid`: big statement with inline product images.
- `sections/qs-tags.liquid`: falling label tags. Only claims already on the store: small batch, made by hand, craft BBQ, Johnson City TN.
- `sections/qs-stats.liquid`: count-up numbers (4 sauces, 6 rubs, 3 regions).
- Heat picker: bottle floats on a glow with a big outlined number.

## Findings
- Sauce and rub PNGs are transparent cut-outs (alpha channel), so they sit directly on dark backgrounds. Collection, kit and gift images are not; they stay in white card frames.
- Dawn `base.css` hides empty divs (`div:empty`): decorative empty elements must be spans (found by the other session's local mock).
- Shopify section schema names are limited to 25 characters.

## Not matched from the videos (needs material)
- Photo ingredient cut-outs around the bottle (using drawn shapes instead).
- Illustrated scroll scene, circle video reveal, store map, real customer photos.

## Untested
- Nothing has run on a Shopify store yet. The custom header replaces Dawn's header, so cart count, search and account links need checking after upload.
