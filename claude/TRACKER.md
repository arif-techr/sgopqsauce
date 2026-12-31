# Task Tracker

Status: `todo` · `doing` · `blocked` · `done`

| # | Task | Status | Owner | Notes |
|---|---|---|---|---|
| 1 | Capture current Shopify store profile | done | Claude | `docs/store-profile.md` (2026-12-17) |
| 2 | Decide redesign platform | done | Arif | Custom Shopify OS 2.0 theme + GSAP/Lenis — `docs/decisions/2026-12-17-redesign-platform.md` |
| 3 | Collect staging image assets | done | — | `claude/Q Sauce Staging Assets/` (47 files + inventory) |
| 4 | Set up project hub + git repo | done | Claude | `claude/` folder in repo |
| 5 | Add metafields: heat 1–5, best-for protein, flavour notes | todo | | Needed for heat scale + rub finder |
| 6 | Set product types and tags on all products | todo | | Product type empty on all 47 |
| 7 | Write About / "low and slow" story copy | todo | | No About page exists |
| 8 | Clarify cap and gift card listings | todo | | Caps are Richardson 111 and 112. Gift cards have separate seasonal artwork and the same denominations. See the December 29 audit. |
| 9 | Source cut-out (transparent) bottle images + vector logo/labels | todo | | Request from client |
| 10 | Bring theme starter into repo root | done | Claude | Dawn 16.2 + GSAP + Lenis, copied from Codex Projects folder (2026-12-17) |
| 12 | Build home page v1 (qs-* sections) | done — needs review | Claude | Hero switcher, ticker, low & slow story, pick your heat, rub finder, collections trio, kits / gifts / tools / merch grids, Instagram fan, wordmark. Checked with theme-check + local mock (desktop + mobile) |
| 13 | Review home page v1 in the design preview (`4-design-preview.ps1` or open `preview/index.html`) | todo | Arif | Static preview, no Shopify login. Rebuild with `node claude/preview-tool/render.js` |
| 20 | Hosted design preview (private Claude artifact) | done | Claude | https://claude.ai/artifact/ScVQYANhvsgDHt546CGhpD — checked in Chrome (arif.techr profile) 2026-12-17; no Shopify login or local server needed |
| 21 | Home page v2: dark look modelled on the two reference videos | done — needs review | Claude | New header + full-screen menu, loading screen, bottle carousel hero with floating shapes, big statement, falling tags, numbered heat picker, number band. Bottle and rub photos are transparent cut-outs. Checked in local mock with Dawn base.css; not yet run on a Shopify store |
| 22 | Two sessions are editing this folder at once (local mock in claude/local-preview added by another session) | open | Arif | Risk of overwriting each other's files; decide which session owns theme files |
| 19 | Shopify CLI login fails with access_denied | blocked | Arif | Needs an account with theme access to the store, or a Theme Access password in `.env` |
| 14 | Confirm sauce heat levels (Original 1, Gold 2, Grand Reserve 3, Spicy 4 are placeholders) | todo | Arif / client | Edit in theme editor → Pick your heat |
| 15 | Confirm "low & slow" story copy and rub-finder matches with client | todo | | Copy is draft |
| 16 | Push to "Q Sauce 2026 - Staging" | todo | | `3-push-staging.ps1` |
| 17 | Collection page, product page, cart drawer (ajax add to cart) | todo | | Add to cart currently goes to the cart page |
| 18 | Real Instagram photos for the fan section | todo | | Falls back to sauce photos |
| 11 | SEO audit of current site | done | Codex | 68 public route observations and relaunch priorities in [the storefront audit](findings/2026-12-29-live-storefront-audit.md) |
| 23 | Capture live storefront data for Shopify and development previews | done | Codex | Catalog, collections, media references, and SEO exports in [the storefront data guide](data/shopqsauce/README.md), linked from `CLAUDE.md` |
