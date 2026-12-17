# Redesign platform decision (2026-12-17)

- Current site: shopqsauce.com runs on Shopify (~35–40 products: sauces, rubs, kits, gifts, tools, merch).
- References reviewed: ZMEU hot sauce (scroll-story site) and a Kinder's BBQ concept (dark product store), both Dribbble videos.
- Recommendation: build a custom Shopify OS 2.0 theme with GSAP (ScrollTrigger and SplitText) and Lenis. Don't migrate to WordPress. Headless Next.js only if the budget allows about 1.5–2× more.
- Rough effort: 160–260 dev hours, about 7–11 weeks including design and assets.
- Full report: https://claude.ai/artifact/LJ6JQwzQC2hVgSfwc3M9U8
- Local theme folder: C:\Users\Ariful Islam\Desktop\Codex Projects\qsauce-shopify-theme (Dawn 16.2 + GSAP 3.15 + Lenis 1.3; scripts 1-setup.ps1, 2-preview.ps1 → http://127.0.0.1:9292, 3-push-staging.ps1 → unpublished "Q Sauce 2026 - Staging")
