# Graph Report - ShopQSauce Web  (2026-12-31)

## Corpus Check
- 183 files · ~276,992 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 220 file(s) not represented in the graph (top: .liquid 126, .css 72, .woff2 10)
- WARNING: 220 of 634 files seen (35%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1372 nodes · 2311 edges · 108 communities (69 shown, 39 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 118 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c2d8f84a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- netlify-site/assets/lenis.min.js
- assets/lenis.min.js
- FacetFiltersForm
- assets/gsap.min.js
- js/gsap.min.js
- netlify-site/assets/gsap.min.js
- render.js
- product-info.js
- server.mjs
- assets/ScrollTrigger.min.js
- netlify-site/assets/ScrollTrigger.min.js
- js/ScrollTrigger.min.js
- quick-order-list.js
- PredictiveSearch
- CartItems
- SlideshowComponent
- assets/qsauce-sections.js
- Dc
- Dc
- r
- CartDisclosureModal
- MenuDrawer
- s
- ce
- BulkAdd
- ce
- quick-add-bulk.js
- r
- global.js
- localization-form.js
- recipient-form.js
- ce
- netlify-site/assets/qsauce-sections.js
- Tween
- Tween
- s
- Dc
- CustomerAddresses
- L
- s
- L
- CartNotification
- VariantSelects
- lf
- services
- Tween
- pickup-availability.js
- quick-add.js
- oc
- oc
- oc
- DetailsDisclosure
- media-gallery.js
- product-form.js
- L
- DetailsModal
- na
- MainSearch
- price-per-item.js
- Q Sauce Shopify store profile (captured 2026-12-17)
- na
- na
- QuantityInput
- magnify.js
- SearchForm
- assets/SplitText.min.js
- netlify-site/assets/SplitText.min.js
- product-model.js
- Ra
- standard-actions-override.js
- Home page v1 — build notes (2026-12-17)
- Home page v2 — notes (2026-12-17)
- ye
- Ra
- he
- Ra
- animations.js
- CartPerformance
- HeaderDrawer
- ProductRecommendations
- he
- M
- product-modal.js
- ScrollTrigger
- i
- o
- M
- shopqsauce/README.md
- cart-disclosure-tooltip.js
- ModalDialog
- pubsub.js
- DisclosuresContent
- PasswordModal
- init
- constants.js
- 2026-12-17-redesign-platform.md

## God Nodes (most connected - your core abstractions)
1. `PredictiveSearch` - 25 edges
2. `FacetFiltersForm` - 22 edges
3. `CartItems` - 20 edges
4. `Dc()` - 19 edges
5. `Dc()` - 19 edges
6. `Dc()` - 19 edges
7. `SlideshowComponent` - 17 edges
8. `CartDisclosureModal` - 15 edges
9. `BulkAdd` - 14 edges
10. `s()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `ey()` --indirect_call--> `i()`  [INFERRED]
  Claude outputs/netlify-site/assets/gsap.min.js → Claude outputs/netlify-site/assets/lenis.min.js
- `Fo()` --indirect_call--> `i()`  [INFERRED]
  Claude outputs/netlify-site/assets/gsap.min.js → Claude outputs/netlify-site/assets/lenis.min.js
- `ub()` --indirect_call--> `i()`  [INFERRED]
  Claude outputs/netlify-site/assets/ScrollTrigger.min.js → Claude outputs/netlify-site/assets/lenis.min.js
- `ey()` --indirect_call--> `i()`  [INFERRED]
  Claude outputs/netlify-site-v2/js/gsap.min.js → Claude outputs/netlify-site/assets/lenis.min.js
- `Fo()` --indirect_call--> `i()`  [INFERRED]
  Claude outputs/netlify-site-v2/js/gsap.min.js → Claude outputs/netlify-site/assets/lenis.min.js

## Import Cycles
- None detected.

## Communities (108 total, 39 thin omitted)

### Community 0 - "netlify-site/assets/lenis.min.js"
Cohesion: 0.06
Nodes (38): ey(), Lw(), adoptNestedScroller(), advance(), checkOverflow(), cleanUpClassName(), constructor(), destroy() (+30 more)

### Community 1 - "assets/lenis.min.js"
Cohesion: 0.07
Nodes (31): Lw(), adoptNestedScroller(), advance(), checkOverflow(), cleanUpClassName(), constructor(), destroy(), emit() (+23 more)

### Community 2 - "FacetFiltersForm"
Cohesion: 0.07
Nodes (6): CartDrawer, CartDrawerItems, FacetFiltersForm, FacetRemove, PriceRange, onKeyUpEscape()

### Community 3 - "assets/gsap.min.js"
Cohesion: 0.06
Nodes (18): Context(), Db(), Eb(), fb(), he(), ia(), ja(), Lc() (+10 more)

### Community 4 - "js/gsap.min.js"
Cohesion: 0.06
Nodes (18): Context(), Db(), Eb(), fb(), ia(), ja(), Lc(), Nc() (+10 more)

### Community 5 - "netlify-site/assets/gsap.min.js"
Cohesion: 0.06
Nodes (18): Context(), Db(), Eb(), fb(), ia(), ja(), Lc(), Nc() (+10 more)

### Community 6 - "render.js"
Cohesion: 0.06
Nodes (26): dependencies, liquidjs@^10.31.0, description, name, private, scripts, start, type (+18 more)

### Community 7 - "product-info.js"
Cohesion: 0.09
Nodes (14): buildRequestUrlWithParams(), connectedCallback(), getSelectedVariant(), getVariantSelects(), handleOptionValueChange(), handleSwapProduct(), handleUpdateProductInfo(), initializeProductSwapUtility() (+6 more)

### Community 8 - "server.mjs"
Cohesion: 0.06
Nodes (21): cleanDescription(), csvRows(), DESCRIPTION_TAGS, engine, HIDDEN_COLLECTIONS, HOSTED, IMG_DIR, JSON_HEADERS (+13 more)

### Community 9 - "assets/ScrollTrigger.min.js"
Cohesion: 0.08
Nodes (4): ic(), Ka(), La(), rb()

### Community 10 - "netlify-site/assets/ScrollTrigger.min.js"
Cohesion: 0.07
Nodes (5): ic(), Ka(), La(), M(), rb()

### Community 11 - "js/ScrollTrigger.min.js"
Cohesion: 0.07
Nodes (5): ic(), Ka(), La(), rb(), ScrollTrigger()

### Community 12 - "quick-order-list.js"
Cohesion: 0.10
Nodes (21): cleanErrorMessageOnType(), connectedCallback(), constructor(), getSectionsToRender(), getTotalBar(), handleScrollIntoView(), handleSwitchVariantOnEnter(), initEventListeners() (+13 more)

### Community 16 - "assets/qsauce-sections.js"
Cohesion: 0.21
Nodes (15): initAll(), initFinder(), pick(), initHeader(), initHeat(), pick(), initHero(), go() (+7 more)

### Community 17 - "Dc"
Cohesion: 0.16
Nodes (15): C(), Dc(), Nq(), Ia(), Ja(), pb(), rc(), tc() (+7 more)

### Community 18 - "Dc"
Cohesion: 0.17
Nodes (14): o(), C(), Dc(), Mq(), Nq(), Tq(), Ia(), Ja() (+6 more)

### Community 19 - "r"
Cohesion: 0.17
Nodes (19): _a(), cb(), cc(), Fo(), ga(), gb(), hb(), ib() (+11 more)

### Community 21 - "MenuDrawer"
Cohesion: 0.26
Nodes (5): getFocusableElements(), MenuDrawer, addTrapFocus(), removeTrapFocus(), trapFocus()

### Community 22 - "s"
Cohesion: 0.17
Nodes (19): _a(), cb(), cc(), Fo(), ga(), gb(), hb(), ib() (+11 more)

### Community 23 - "ce"
Cohesion: 0.22
Nodes (14): Ae(), ce(), $d(), ee(), ha(), ka(), le(), me() (+6 more)

### Community 25 - "ce"
Cohesion: 0.20
Nodes (15): Ae(), ce(), $d(), ee(), ha(), ka(), le(), me() (+7 more)

### Community 26 - "quick-add-bulk.js"
Cohesion: 0.21
Nodes (8): constructor(), getSectionsToRender(), getSectionsUrl(), listenForActiveInput(), listenForKeydown(), renderSections(), selectProgressBar(), updateMultipleQty()

### Community 27 - "r"
Cohesion: 0.17
Nodes (19): _a(), cb(), cc(), Fo(), ga(), gb(), hb(), ib() (+11 more)

### Community 28 - "global.js"
Cohesion: 0.10
Nodes (6): BulkModal, DeferredMedia, HTMLUpdateUtility, ModalOpener, SectionId, trapFocusHandlers

### Community 29 - "localization-form.js"
Cohesion: 0.21
Nodes (7): closeSelector(), filterCountries(), hidePanel(), normalizeString(), onContainerKeyUp(), openSelector(), resetFilter()

### Community 30 - "recipient-form.js"
Cohesion: 0.27
Nodes (10): clearErrorMessage(), clearInputFields(), constructor(), disableableFields(), disableInputFields(), displayErrorMessage(), enableInputFields(), inputFields() (+2 more)

### Community 31 - "ce"
Cohesion: 0.22
Nodes (14): Ae(), ce(), $d(), ee(), ha(), ka(), le(), me() (+6 more)

### Community 32 - "netlify-site/assets/qsauce-sections.js"
Cohesion: 0.27
Nodes (12): initAll(), initFinder(), pick(), initHeat(), pick(), initHero(), go(), restart() (+4 more)

### Community 33 - "Tween"
Cohesion: 0.21
Nodes (13): _assertThisInitialized(), Gc(), Hc(), ic(), t(), ta(), Timeline(), Tween() (+5 more)

### Community 34 - "Tween"
Cohesion: 0.21
Nodes (13): _assertThisInitialized(), Gc(), Hc(), ic(), t(), ta(), Timeline(), Tween() (+5 more)

### Community 35 - "s"
Cohesion: 0.27
Nodes (11): jf(), lf(), mf(), N(), nf(), O(), of(), tf() (+3 more)

### Community 36 - "Dc"
Cohesion: 0.17
Nodes (14): C(), Dc(), Mq(), Nq(), Tq(), Ia(), Ja(), pb() (+6 more)

### Community 37 - "CustomerAddresses"
Cohesion: 0.24
Nodes (3): attributes, CustomerAddresses, selectors

### Community 38 - "L"
Cohesion: 0.18
Nodes (13): A(), B(), F(), G(), fd(), L(), P(), Q() (+5 more)

### Community 39 - "s"
Cohesion: 0.27
Nodes (11): jf(), lf(), mf(), N(), nf(), O(), of(), tf() (+3 more)

### Community 40 - "L"
Cohesion: 0.20
Nodes (12): A(), B(), F(), G(), fd(), L(), P(), Q() (+4 more)

### Community 43 - "lf"
Cohesion: 0.27
Nodes (11): jf(), lf(), mf(), N(), nf(), O(), of(), tf() (+3 more)

### Community 44 - "services"
Cohesion: 0.14
Nodes (13): key, sync, value, services, branch, buildCommand, envVars, healthCheckPath (+5 more)

### Community 45 - "Tween"
Cohesion: 0.21
Nodes (13): _assertThisInitialized(), Gc(), Hc(), ic(), t(), ta(), Timeline(), Tween() (+5 more)

### Community 46 - "pickup-availability.js"
Cohesion: 0.29
Nodes (6): constructor(), fetchAvailability(), handleBodyClick(), hide(), onClickRefreshList(), update()

### Community 47 - "quick-add.js"
Cohesion: 0.31
Nodes (7): hide(), preprocessHTML(), preventDuplicatedIDs(), preventVariantURLSwitching(), removeDOMElements(), removeGalleryListSemantic(), updateImageSizes()

### Community 48 - "oc"
Cohesion: 0.20
Nodes (10): Db(), J(), nb(), oc(), qc(), Tb(), Ua(), Va() (+2 more)

### Community 49 - "oc"
Cohesion: 0.20
Nodes (10): Db(), J(), nb(), oc(), qc(), Tb(), Ua(), Va() (+2 more)

### Community 50 - "oc"
Cohesion: 0.20
Nodes (10): Db(), J(), nb(), oc(), qc(), Tb(), Ua(), Va() (+2 more)

### Community 52 - "media-gallery.js"
Cohesion: 0.39
Nodes (8): announceLiveRegion(), constructor(), onSlideChanged(), playActiveMedia(), preventStickyHeader(), removeListSemantic(), setActiveMedia(), setActiveThumbnail()

### Community 53 - "product-form.js"
Cohesion: 0.28
Nodes (3): createCartLinesUpdateEvent(), handleErrorMessage(), onSubmitHandler()

### Community 54 - "L"
Cohesion: 0.25
Nodes (9): A(), B(), F(), G(), fd(), L(), P(), Q() (+1 more)

### Community 56 - "na"
Cohesion: 0.16
Nodes (12): Aa(), Animation(), Ca(), Da(), la(), ma(), na(), Ua() (+4 more)

### Community 58 - "price-per-item.js"
Cohesion: 0.36
Nodes (5): constructor(), getCartQuantity(), getVolumePricingArray(), onInputChange(), updatePricePerItem()

### Community 59 - "Q Sauce Shopify store profile (captured 2026-12-17)"
Cohesion: 0.25
Nodes (7): Collections (10), Current home page (template order), Data gaps that affect the redesign, Navigation, Products (47), Q Sauce Shopify store profile (captured 2026-12-17), Store

### Community 60 - "na"
Cohesion: 0.16
Nodes (12): Aa(), Animation(), Ca(), Da(), la(), ma(), na(), Ua() (+4 more)

### Community 61 - "na"
Cohesion: 0.16
Nodes (12): Aa(), Animation(), Ca(), Da(), la(), ma(), na(), Ua() (+4 more)

### Community 63 - "magnify.js"
Cohesion: 0.57
Nodes (6): createOverlay(), enableZoomOnHover(), magnify(), moveWithHover(), prepareOverlay(), toggleLoadingSpinner()

### Community 65 - "assets/SplitText.min.js"
Cohesion: 0.43
Nodes (4): constructor(), kill(), revert(), split()

### Community 66 - "netlify-site/assets/SplitText.min.js"
Cohesion: 0.43
Nodes (4): constructor(), kill(), revert(), split()

### Community 68 - "Ra"
Cohesion: 0.53
Nodes (6): Eb(), Ma(), Na(), Oa(), Ra(), z()

### Community 69 - "standard-actions-override.js"
Cohesion: 0.40
Nodes (4): collectCartSections(), DAWN_CART_TAGS, DAWN_PUBSUB_REFRESHED_SECTIONS, refreshDawnCartUI()

### Community 70 - "Home page v1 — build notes (2026-12-17)"
Cohesion: 0.33
Nodes (5): Findings while building, Home page v1 — build notes (2026-12-17), Not done yet, Placeholders to confirm, What was built

### Community 71 - "Home page v2 — notes (2026-12-17)"
Cohesion: 0.33
Nodes (5): Findings, Home page v2 — notes (2026-12-17), New in v2, Not matched from the videos (needs material), Untested

### Community 72 - "ye"
Cohesion: 0.40
Nodes (5): Rd(), Vd(), Wd(), yd(), ye()

### Community 73 - "Ra"
Cohesion: 0.53
Nodes (6): Eb(), Ma(), Na(), Oa(), Ra(), z()

### Community 74 - "he"
Cohesion: 0.40
Nodes (5): he(), Md(), Nd(), Od(), Pd()

### Community 75 - "Ra"
Cohesion: 0.53
Nodes (6): Eb(), Ma(), Na(), Oa(), Ra(), z()

### Community 76 - "animations.js"
Cohesion: 0.60
Nodes (4): initializeScrollAnimationTrigger(), initializeScrollZoomAnimationTrigger(), onIntersection(), percentageSeen()

### Community 80 - "he"
Cohesion: 0.40
Nodes (5): he(), Md(), Nd(), Od(), Pd()

### Community 82 - "product-modal.js"
Cohesion: 0.50
Nodes (3): hide(), show(), showActiveMedia()

### Community 85 - "i"
Cohesion: 0.50
Nodes (4): ey(), i(), scroll(), ub()

### Community 87 - "o"
Cohesion: 0.50
Nodes (5): o(), Mq(), Tq(), Mp(), Mp()

### Community 89 - "shopqsauce/README.md"
Cohesion: 0.08
Nodes (21): Files, Shop Q Sauce development data, Using it across the development sites, Catalog and migration, Coverage, Relaunch priorities, Shop Q Sauce live storefront audit, Storefront and purchase flow (+13 more)

## Knowledge Gaps
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `i()` connect `netlify-site/assets/lenis.min.js` to `r`, `r`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Dc()` (e.g. with `Jq()` and `Tq()`) actually correct?**
  _`Dc()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `netlify-site/assets/lenis.min.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05909090909090909 - nodes in this community are weakly interconnected._
- **Why does `ub()` connect `netlify-site/assets/lenis.min.js` to `netlify-site/assets/ScrollTrigger.min.js`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Dc()` (e.g. with `Jq()` and `Tq()`) actually correct?**
  _`Dc()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `assets/lenis.min.js` be split into smaller, more focused modules?**
  _Cohesion score 0.070578231292517 - nodes in this community are weakly interconnected._
- **Why does `Fo()` connect `r` to `netlify-site/assets/lenis.min.js`, `js/gsap.min.js`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._