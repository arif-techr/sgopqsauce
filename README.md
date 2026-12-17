# Q Sauce 2026 - Shopify theme

A custom theme for shopqsauce.com, built on Shopify Dawn 16.2 with GSAP 3.15 (ScrollTrigger, SplitText) and Lenis 1.3 for the animated storytelling design.

- Store: f89458-36.myshopify.com
- Live theme: "Copy of Spotlight" (left untouched)
- Staging theme: "Q Sauce 2026 - Staging" (unpublished)

## Run it (Windows PowerShell)

Right-click a script and choose "Run with PowerShell", or run it from this folder:

1. `.\1-setup.ps1` installs Node.js, Git and Shopify CLI (one time only)
2. `.\2-preview.ps1` starts the local preview at **http://127.0.0.1:9292**, which reloads live as files change
3. `.\3-push-staging.ps1` uploads the theme to Shopify as the unpublished staging theme

If PowerShell blocks scripts, run this once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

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
