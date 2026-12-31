# Shop Q Sauce development data

The snapshot covers the public Shopify storefront at [shopqsauce.com](https://shopqsauce.com/). Captured December 29, 2026 at 11:37 UTC. See [the audit](../../findings/2026-12-29-live-storefront-audit.md) for findings, priorities, and coverage limits.

## Files

| File | What to use it for |
|---|---|
| [storefront.json](2026-12-29/storefront.json) | Full public catalog payloads with descriptions, options, variants, and images. Also includes ordered collection membership, homepage sections and navigation, sitemap URLs, page metadata, and visible policy and page text. |
| [variants.csv](2026-12-29/variants.csv) | 61 rows with product and variant IDs, handles, options, URLs, USD prices, and availability at capture. |
| [collections.csv](2026-12-29/collections.csv) | All 10 public collections, including both Shopify's reported count and the ordered handles returned by each public collection feed. |
| [images.csv](2026-12-29/images.csv) | 87 product image records and five homepage slides. 44 product image records have a matching staged file. Use the repo-relative local path where present, or the source URL. The [staging asset inventory](../../Q%20Sauce%20Staging%20Assets/Asset%20inventory.csv) also lists brand files, image dimensions, and transparency. |
| [routes-seo.csv](2026-12-29/routes-seo.csv) | 68 route observations with canonical URL, description, headings, structured data, and image alt counts. The sitemap column identifies the 62 URLs listed in the content sitemaps. |

## Using it across the development sites

| Project surface | How to use the snapshot |
|---|---|
| Shopify Liquid theme in the repository root | Preserve `/products/{handle}` and `/collections/{handle}` when migrating the storefront. Resolve live prices, availability, option selection, and purchase behavior through Shopify products and variants. Use the snapshot to check coverage and compare rendering. |
| Local Shopify mock in [`claude/local-preview/`](../../local-preview/) | Use `products` and `membership` from the JSON to build fixtures. Keep IDs, options, and variant availability together. For a separate test checkout, use the test store's own variant IDs. |
| Static previews in [`preview/`](../../../preview/) and [`Claude outputs/`](../../../Claude%20outputs/) | Build product cards and links from the JSON or CSV and copy only the needed local media into the preview's asset directory. Use the captured price as dated display data and link purchase actions to Shopify. |

Join products and collections by **handle** and variants by **variant ID**. Several products share a title or belong to multiple collections. Prices in the feed and variant CSV are decimal USD amounts. Convert to cents when a consuming API expects minor units. Use `membership[collection_handle]` to reproduce the ordered public collection, and use the global `products` array for the full public catalog. A blank image path means the audit did not match the source URL to an existing file.

The capture is reference data kept under the repository's existing Shopify upload exclusion for `claude/`. Show public descriptions by using a trusted renderer or sanitizing the captured HTML before inserting it into a static site. Use the policy text for audit reference and confirm approved copy before publication.
