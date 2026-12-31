# Q Sauce 2026 - Shopify theme

A custom theme for shopqsauce.com. The homepage ports the client’s Hostinger WordPress design to Shopify Liquid with GSAP and ScrollTrigger. Product, collection, and cart pages use the existing Dawn templates.

- Store: f89458-36.myshopify.com
- Live theme: "Copy of Spotlight" (left untouched)
- Staging theme: "Q Sauce 2026 - Staging" (unpublished)

## Run it (Windows PowerShell)

Right-click a script and choose "Run with PowerShell", or run it from this folder:

1. `.\1-setup.ps1` installs Node.js, Git and Shopify CLI (one time only)
2. `.\2-preview.ps1` starts the local preview at **http://127.0.0.1:9292**, which reloads live as files change
3. `.\3-push-staging.ps1` uploads the theme to Shopify as the unpublished staging theme
4. `.\4-local-mock.ps1` starts the local preview at **http://127.0.0.1:9293**. It renders the Shopify homepage layout and section with sample catalog data. Product pages, collections, and the cart on this port are local simulations. Refresh the browser to see edits.

If PowerShell blocks scripts, run this once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

In Shopify’s theme editor, open the **Q Sauce homepage** section to edit the hero description and select products and collections. If a picker is empty, the theme looks up the existing Q Sauce handle. Product links use the store’s Shopify product pages and the order button opens the Shopify catalog.

## Live storefront reference

The [storefront data guide](claude/data/shopqsauce/README.md) links the public Shopify catalog snapshot, CSV exports, existing staging images, and the audit. It explains how to use the same source data across the theme and previews.

## Folder layout
- `assets/` CSS, JS and images (qsauce-brand.css and qsauce-motion.js are ours)
- `sections/` home page and template sections (new Q Sauce sections are prefixed `qs-`)
- `snippets/`, `layout/`, `templates/`, `config/`, `locales/` are standard Shopify theme folders
- `claude/` holds project notes, findings, the task tracker and staging images (never uploaded to Shopify)

## Motion attributes (any section)
- `data-qs-reveal` fades up on scroll
- `data-qs-split` reveals text word by word
- `data-qs-parallax="0.2"` adds depth movement
- All motion turns off when the reduce-motion setting is on, and smooth scroll turns off inside the theme editor.
