# Commerce Surface Catalog

This catalog is a routing aid for agents and developers assembling Campaign Cart funnels from designed HTML. It should stay dry and predictable: use it to pick known template-family surfaces, not to make expensive visual guesses.

Machine-readable companion: [`commerce-surface-catalog.json`](./commerce-surface-catalog.json). The JSON catalog now includes an `agentContract` block for each first-class checkout family plus `sharedFrontmatterVocabulary` for cross-family fields such as `packages`, `shipping_methods`, `bundles`, `variant_slots`, `order_bump`, `upsell_offer`, `upsell_bundle_tiers`, `receipt_summary`, payment flags, and SDK 0.4.27 line-item personalization (`slot_personalization` for the MV per-slot picker, `order_personalization` for the order-wide default).

Line-item personalization possibilities are the same on checkout and upsell surfaces: only MV / variant slot pickers (MV checkout/select and the MV upsell offer) can carry per-line text via `slot_personalization` (`data-next-property`); standard tier-swap selectors and bundle upsell offers (stepper/tier-pills/tier-cards) can only carry one shared value via `order_personalization` (`data-next-default-property`); a standalone product needs an MV-style slot picker to get per-line text. Live examples are wired on the MV templates only — the full matrix and rules live in `CLAUDE.md` and `docs/campaign-page-kit-template-context.md`.

## Confidence Policy

Template family selection should be cheap and confidence-gated.

Prefer signals in this order:

1. Explicit user instruction.
2. CampaignSpec template fields.
3. Export folder/file names.
4. Unique commerce structure.
5. Distinct checkout layout structure.
6. Class-name fingerprints.

Do not infer from brand colors, product category, copy tone, or a single shared primitive such as `payment-methods.html`.

High confidence currently means `>= 0.85`, matching the JSON catalog. If the top family match is below high confidence, or if two families look plausible, ask the user before wiring commerce components. A good passback is:

> I can map this design to `apollo` or `apollo-mv-single-step`. The ambiguous surfaces are the Apollo checkout layout plus MV variant slot behavior. Which family should I use before wiring SDK components?

## Family Surface Matrix

| Family | Status | Primary Checkout Surface | Summary | Notes |
| --- | --- | --- | --- | --- |
| `apollo` | Include-driven frontmatter API exists | Tiered bundle selector with card style dispatcher | `cart-summary01-04` | **Flagship** single-step checkout: Apollo direct-response layout, `bundle_card_style`, checkout reveal, two bump slots. Checkout component CSS in shared `next-core.css`. |
| `apollo-mv-single-step` | Partial frontmatter API exists | MV configurable selector in Apollo checkout shell | `cart-summary01/03/04` | **Flagship** MV checkout: Apollo layout + `checkout_step.selector_layout`, `checkout-apollo-mv-full.js`, selector/form bump slots. |
| `olympus` | Include-driven frontmatter API exists | Tiered bundle selector (classic os-card) | `cart-summary01-04` | Classic tiered checkout; same `bundle-selector.html` contract as Apollo but os-card visual default. Bundle upsell pages use include-owned offer partials fed by `upsell_offer` / `upsell_bundle_tiers`. |
| `demeter` | Partial include/frontmatter API exists | Editorial tier cards | `cart-summary03` side cart | Checkout plus upsell/receipt surfaces are include-owned; upsell exposes `upsell_offer` / `upsell_bundle_tiers`, receipt exposes `receipt_summary`. |
| `shop-single-step` | Partial include API exists | Shop checkout with single-step payment | `cart-summary04` checkout summary | Highly used shop flow; checkout, receipt, and upsell SDK surfaces are now include-owned and catalog-wrapped. |
| `shop-three-step` | Include-driven upsell contract exists | Information -> shipping -> billing checkout | `cart-summary04` checkout/review shape | Shipping methods are rendered dynamically from `sdk.getShippingMethods()`; do not add Olympus-style `shipping_methods` frontmatter for checkout shipping. Bundle upsell pages use include-owned offer partials fed by `upsell_offer` / `upsell_bundle_tiers`. |
| `olympus-mv-single-step` | Partial frontmatter API exists | MV configurable selector in checkout | `cart-summary01/03/04` | First-class MV checkout selector promoted to `mv-configurable-selector.html`; `checkout_step.selector_layout: grid \| vertical`. MV upsell pages expose `upsell_offer`, `upsell_mv_tiers`, and standard `upsell_bundle_tiers` through includes. |
| `olympus-mv-two-step` | Partial frontmatter API exists | Select step + checkout review/payment | `cart-summary03/04` | First-class select surface promoted to `mv-selection-step.html` + `mv-slot-stage.html`; `select_step.selector_layout: grid \| vertical`. MV upsell pages expose `upsell_offer`, `upsell_mv_tiers`, and standard `upsell_bundle_tiers` through includes. |

## Agent Contract Layer

The contract layer is intentionally lighter than a campaign readiness check. It does not validate a real CampaignSpec against a live Campaigns API; it documents how an agent should translate spec/API truth into starter-template frontmatter and partial choices.

Use it in this order:

1. Pick the family from cheap catalog signals and ask when ambiguous.
2. Read `families[family].agentContract` in the JSON catalog.
3. Replace all `frontmatter.demoOnlyValues` from the target CampaignSpec/API.
4. Use the family fixture under `docs/fixtures/campaign-specs/` as an example of the mapping shape, not as live data.
5. Run `npm run lint:agent-contracts` after catalog or fixture changes.

The important boundary is: CampaignSpec/API owns package refs, shipping refs, vouchers, payment support, routing, tracking, footer links, and SEO. Starter templates own the stable SDK DOM shape and family-specific frontmatter vocabulary.

Two shared upsell partial defaults live inside generated `_includes/upsell/` files rather than every demo page's frontmatter, so replace or hide both explicitly when building a merchant campaign: `upsell/offer-heading.html` renders five stars and `(19,569 Ratings)` / `4.8/5 - 19,569+ Reviews` whenever `upsell_offer.rating_text` is unset (replace with the merchant's real review figures or set `upsell_offer.show_rating: false`), and `upsell/header-bar.html` defaults its `logo` include parameter to `images/next-dark.svg` while `header_bar` in frontmatter picks only `steps` vs `logo` (pass `logo='<brand-logo-asset-path>'` on every upsell page's `upsell/header-bar.html` include alongside replacing the logo in `_includes/checkout-header.html` and `receipt.html`).

Catalog component names should be generic by default. Use names like `upsell-offer` (the composable upsell shell; `offer_type` selects stepper / tier-pills / tier-cards / single / mv) when the SDK attributes and frontmatter contract are shared across families. Reserve family-specific names for surfaces with genuinely different SDK ownership or frontmatter contracts, such as MV configurable upsells.

## Template Reference Proof

A family may publish a `templateReference` when it has a versioned contract plus real desktop and mobile render evidence. Campaigns OS uses this proof to cover commerce pages that intentionally inherit the selected template instead of receiving bespoke HTML source.

The reference must name the family and version, link a contract or artifact path, and provide one hash-verified screenshot for each standard viewport. Screenshot files live under `docs/template-references/<family>/`; `npm run lint:agent-contracts` verifies their paths, dimensions metadata, unique viewport coverage, and SHA-256 hashes. A family without this block remains usable as a starter template, but Campaigns OS must report missing Template Reference proof rather than inventing a design baseline.

Apollo is the first published reference: `template-reference-apollo` at `sdk-0.4.37-2026-08-21`, with checkout captures at 1440px desktop and 390px mobile.

Hash verification proves the committed PNGs are the files the catalog names; it cannot prove they still look like the template. So the same lint also reports staleness: for each family with a `templateReference`, it asks git whether render-affecting sources — `src/<family>/`, the shared sources under `_shared/` that sync into it, and the canonical `next-core.css` — have changed since `source_commit`. If any have, it warns and points at the family's recapture steps. The warning is informational and does not fail CI, because a render-affecting change is not automatically a visual one; when it fires, recapture the references or confirm the render is unchanged and re-stamp `source_commit`.

## Market-Sensitive Copy Review

Starter templates include demo copy for shipping, carrier, warehouse, address, and manufacturing claims. Treat those claims as replace-or-confirm campaign copy when the CampaignSpec declares additional currencies, non-US shipping countries, `available_shipping_countries: "all"`, or the builder records the campaign as country-specific or multi-market.

This is a warning contract, not an automatic removal rule. Some global campaigns really do ship from a US warehouse or manufacture in the USA. Preserve those claims only when the CampaignSpec, source design, or operator explicitly confirms them.

Warn on obvious market-sensitive patterns such as `USPS`, `ships from the USA`, `US warehouse`, `contiguous US`, `All US orders ship free`, `Made in USA`, `manufactured in the USA`, `State`, and `ZIP Code`.

## Fixture Specs

Each first-class checkout family has a small CampaignSpec-shaped fixture:

| Family | Fixture |
| --- | --- |
| `apollo` | `docs/fixtures/campaign-specs/apollo-tiered-apollo-layout.json` |
| `apollo-mv-single-step` | `docs/fixtures/campaign-specs/apollo-mv-single-step-configurable.json` |
| `olympus` | `docs/fixtures/campaign-specs/olympus-tiered-standard-free.json` |
| `demeter` | `docs/fixtures/campaign-specs/demeter-editorial-tiered.json` |
| `shop-single-step` | `docs/fixtures/campaign-specs/shop-single-step-upsell-receipt.json` |
| `shop-three-step` | `docs/fixtures/campaign-specs/shop-three-step-dynamic-shipping.json` |
| `olympus-mv-single-step` | `docs/fixtures/campaign-specs/olympus-mv-single-step-configurable.json` |
| `olympus-mv-two-step` | `docs/fixtures/campaign-specs/olympus-mv-two-step-configurable.json` |

These fixtures deliberately include `sdk_hints.frontmatter` so agents can see the intended mapping. They are not canonical Campaign Map Builder exports, and every numeric `ref_id` is illustrative.

## Gap Matrix

| Family | Surface | Current Implementation | Frontmatter Contract | Lint Coverage | Promotion Needed | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| `apollo` | Tiered bundle selector with card styles | Includes: `bundle-selector.html`, `bundle-card.html`, `bundle-card-product.html`, `bundle-card-classic.html`, `bundle-card-tiles.html`; used from `src/apollo/checkout.html`. | Yes: `bundle_card_style`, `bundles` (incl. `vouchers` → `data-next-bundle-vouchers` for tier shipping coupons), `packages`, `shipping_methods`, `selector_order_bump_variant`, `order_bump_variant`, `checkout_reveal`, Apollo layout frontmatter (`promo_banner`, `product_heading`, etc.). Product/classic cards show additive coupon badge via `data-next-discounts="voucher"`; tiles omits the badge (pricing only). Styling in shared `next-core.css`. | Yes under promoted/all-page SDK lint. | No current promotion gap. | Done |
| `apollo` | Selector-area and form-section bumps | `bump-check03.html` below selector via `selector_order_bump_variant`; form-section bumps via `order_bump_variant` + `bump-check01.html` / `bump-switch01.html`. | Yes: two independent bump slots; `order_bump.check03.*` frontmatter only for check03 config. | Yes under promoted/all-page SDK lint. | Monitor sync/price display modes on check03. | Watch |
| `apollo` | Composable upsell page (all upsell surfaces) | Shell include: `upsell/offer.html` (`data-next-catalog-component="upsell-offer"`, `offer_type` tier-cards \| tier-pills \| stepper \| single \| mv) dispatching `upsell-offer-context` / `-selector` / `-controls` / `-heading` / `-bullets` / `-prices` / `-media`, `upsell-cta`, `upsell-decline`, `upsell-video`, `upsell-guarantees`; page-level `upsell-announcement`, `upsell-header-bar` (steps \| logo), `upsell-hero` (band \| card), `upsell-body` (reviews \| features \| comparison \| steps), `upsell-closing-cta` (cta \| card, proxy actions). Used from `src/apollo/upsell-bundle-stepper.html`, `upsell-bundle-tier-pills.html`, `upsell-bundle-tier-cards.html`, `upsell-single.html`, `upsell-vsl.html`. | Yes: `upsell_offer`, `upsell_bundle_tiers`, `upsell_layout`, `upsell_hero`, `offer_bullets`, `upsell_video`, `upsell_guarantees`, `upsell_body`, `closing_cta`, `announcement_text` / `announcement_variant`, `header_bar`, `countdown_timer`, `swiper_slides` / `swiper_thumbs` / `media_images`. | Yes under promoted/all-page SDK lint (all five apollo upsell pages). | Rolled out to all eight families in the same PR; `type: mv` browser-verified on apollo-mv-single-step. | Done |
| `apollo` | Single-offer upsell page | `offer_type='single'` on `upsell/offer.html` from `src/apollo/upsell-single.html` + `upsell/body.html` sections + `upsell/closing-cta.html` variant=card (proxy accept/skip → one SDK offer). Optional `voucher` routes through a hidden linked bundle selector outside the offer; timer via `countdown-timer.html` in SDK `duration` mode. The v1 keys `offer_features` / `offer_comparison` / `offer_steps` / `guarantee_note` are replaced by `upsell_body` sections and `closing_cta`. | Yes: `upsell_offer`, `upsell_layout`, `upsell_hero`, `upsell_body`, `closing_cta`, `countdown_timer`, `announcement_text`. | Yes under promoted SDK lint (`upsell-single` page). | Demo copy is a protection plan; every string is a frontmatter override. `pricing_mode` full_price (default, shared contract) \| discounted \| compare_at \| unit_total \| unit_only. | Done |
| `apollo-mv-single-step` | Single-offer upsell page | `upsell_offer.type: single` on the shared `upsell/offer.html` shell from `src/apollo-mv-single-step/upsell-single.html`; same contract as the apollo row (demo package 77 on the MV campaign, no voucher). | Yes: same inputs as apollo. | Yes under promoted SDK lint. | Copy of the apollo partial; `countdown-timer.html` added alongside. | Done |
| `olympus` | Single-offer upsell page | `upsell_offer.type: single` on the shared `upsell/offer.html` shell from `src/olympus/upsell-single.html`; same contract as the apollo row. | Yes: same inputs as apollo. | Yes under promoted SDK lint. | Copy of the apollo partial; `countdown-timer.html` added alongside. | Done |
| `olympus-mv-single-step` | Single-offer upsell page | `upsell_offer.type: single` on the shared `upsell/offer.html` shell from `src/olympus-mv-single-step/upsell-single.html`; same contract as the apollo row (demo package 77 on the MV campaign, no voucher). | Yes: same inputs as apollo. | Yes under promoted SDK lint. | Copy of the apollo partial; `countdown-timer.html` added alongside. | Done |
| `olympus-mv-two-step` | Single-offer upsell page | `upsell_offer.type: single` on the shared `upsell/offer.html` shell from `src/olympus-mv-two-step/upsell-single.html`; same contract as the apollo row (demo package 77 on the MV campaign, no voucher). | Yes: same inputs as apollo. | Yes under promoted SDK lint. | Copy of the apollo partial; `countdown-timer.html` added alongside. | Done |
| `demeter` | Single-offer upsell page | `upsell_offer.type: single` on the shared `upsell/offer.html` shell from `src/demeter/upsell-single.html`; same contract as the apollo row (every family's partial defaults `pricing_mode` full_price per the shared commerce contract; demo page opts into discounted). | Yes: same inputs as apollo. | Yes under promoted SDK lint. | Copy of the apollo partial; `countdown-timer.html` added alongside. | Done |
| `shop-single-step` | Single-offer upsell page | `upsell_offer.type: single` on the shared `upsell/offer.html` shell from `src/shop-single-step/upsell-single.html`; same contract as the apollo row. | Yes: same inputs as apollo. | Yes under promoted SDK lint. | Copy of the apollo partial; `countdown-timer.html` added alongside. | Done |
| `shop-three-step` | Single-offer upsell page | `upsell_offer.type: single` on the shared `upsell/offer.html` shell from `src/shop-three-step/upsell-single.html`; same contract as the apollo row. | Yes: same inputs as apollo. | Yes under promoted SDK lint. | Copy of the apollo partial; `countdown-timer.html` added alongside. | Done |
| `apollo` | Checkout reveal and Apollo layout blocks | `checkout-apollo.js` + partials (`checkout-header`, `product-heading`, `promo-banner`, `countdown-timer`, `as-seen-in`, `reviews-slider`, `guarantee`). | Yes: `checkout_reveal`, `checkout_reveal_cta`, plus layout object frontmatter. CSS promoted to `next-core.css`. | Yes under promoted/all-page SDK lint. | Keep checkout page `styles:` to CDN + route-specific only. | Done |
| `apollo-mv-single-step` | MV selector + Apollo shell | Include: `mv-configurable-selector.html` inside Apollo checkout layout; runtime `checkout-apollo-mv-full.js`. | Yes: `checkout_step.selector_layout`, `variant_slots`, `selector_order_bump_variant`, `order_bump_variant`, `checkout_reveal`, `slot_personalization`, `order_personalization`. | Yes under promoted/all-page SDK lint. | Monitor selector layout and bump slot contracts. | Watch |
| `olympus` | Tiered bundle selector | Include: `src/olympus/_includes/bundle-selector.html`; used from `src/olympus/checkout.html`. | Yes: `selector_id`, `await`, `include_shipping`, `selection_mode`, `packages.main_package`, `shipping_methods`, and `bundles` with quantity-driven item JSON. Starter `shipping_methods` demonstrate one method on every tier plus a free-shipping coupon on 2+ (`bundles[].vouchers` → `data-next-bundle-vouchers`); replace both from the target CampaignSpec/Campaigns App. | Yes under promoted/all-page SDK lint. | No current promotion gap; keep selector refs aligned with CampaignSpec/API when cloning. | Done |
| `olympus` | Order summary | Includes: `cart-summary01.html` through `cart-summary04.html`; checkout selects via `cart_summary_variant` and defaults to `01`. | Yes: `cart_summary_variant` can select `01`, `02`, `03`, or `04`; summary internals remain SDK-owned. | Yes under promoted/all-page SDK lint. | Add copy-level summary params only when a future campaign needs them. | Watch |
| `olympus` | Payment shell | Include: `payment-methods.html`; express checkout has a matching component header. | Yes: `show_paypal`, `show_klarna`, `show_apple_pay`, `show_google_pay`. | Yes under promoted/all-page SDK lint. | Keep as shared model for other families. | Done |
| `olympus` | Order bump | `bump-check01.html`, `bump-check02.html`, `bump-check03.html`, and `bump-switch01.html` have component headers/wrappers; checkout selects via `order_bump_variant`. | Yes: `order_bump_variant` supports `check01`, `check02`, `check03`, `switch01`, combined variants, and `none`; `order_bump.check01`, `order_bump.check02`, `order_bump.check03`, and `order_bump.switch01` control package refs and copy. | Yes under promoted/all-page SDK lint. | No current promotion gap; replace demo bump package refs from CampaignSpec/API or disable bumps. | Done |
| `olympus` | Bundle upsell pages | Shared composable set `_includes/upsell/*` (`upsell/offer.html` shell, `upsell_offer.type` stepper | tier-pills | tier-cards); used from the matching upsell pages. | Yes: `upsell_offer` controls package/selector/voucher ids and button copy; `upsell_bundle_tiers` controls tier ids, item JSON, vouchers, labels, and selected state. | Yes under promoted/all-page SDK lint. | Monitor future campaign-specific markup changes. | Watch |
| `demeter` | Editorial tier selector | Include: `src/demeter/_includes/editorial-tier-selector.html`; used from `src/demeter/checkout.html`. | Yes: selector mode, include shipping, `packages.main_package`, `shipping_methods`, `bundles` array with quantity-driven item JSON, and `price_display_variant`. Starter shipping refs demonstrate one method on every tier plus a free-shipping coupon on 2+ (`bundles[].vouchers` → `data-next-bundle-vouchers`); replace both from the target CampaignSpec/Campaigns App. | Yes under promoted/all-page SDK lint. | Monitor future campaign-specific markup changes. | Watch |
| `demeter` | Side summary and bump | Include: `src/demeter/_includes/cart-summary03.html`, selected by `cart_summary_variant` from checkout side cart; bump includes are frontmatter-controlled, including the shared `bump-check03.html` product-card option. | Yes: `cart_summary_variant`, `cart_summary_heading`, `cart_summary_subtitle`, `cart_summary_feature_package`, `order_bump_variant`, and `order_bump.*`. | Yes under promoted/all-page SDK lint. | Add more summary variants only if Demeter gains them. | Watch |
| `demeter` | Receipt/order confirmation | Includes: `receipt-skeleton.html`, `receipt-order-summary-mobile.html`, and `receipt-order-summary-desktop.html`; used from `src/demeter/receipt.html`. | Yes: `receipt_summary` controls title, scroll hint, and separate mobile/desktop order item template IDs. | Yes under promoted/all-page SDK lint. | Monitor for campaign-specific receipt copy variants. | Watch |
| `demeter` | Upsell selectors/actions | Shared composable set `_includes/upsell/*` (`upsell/offer.html` shell, `upsell_offer.type` stepper | tier-pills | tier-cards); used from the matching upsell pages. | Yes: `upsell_offer` controls package/selector/voucher ids and button copy; `upsell_bundle_tiers` controls tier ids, item JSON, vouchers, labels, and selected state. | Yes under promoted/all-page SDK lint. | Monitor future campaign-specific markup changes. | Watch |
| `shop-single-step` | Checkout summary/payment/bump | Includes: `cart-summary04.html`, `express-checkout.html`, `payment-methods.html`, and configurable bump variants; used from `src/shop-single-step/checkout.html`. | Partial: `order_bump_variant` can select check, product-card, switch, or none variants; `order_bump.check02` controls the default shop bump, and `order_bump.check03` controls the shared product-card bump. Checkout summary remains fixed to the shop layout's `cart-summary04`. | Yes under promoted/all-page SDK lint and shop-single-step all-page lint. | Add `cart_summary_variant` only if a future shop layout can switch summaries without nesting accordions or breaking the right-column layout. | Watch |
| `shop-single-step` | Receipt/order confirmation | Includes: `receipt-skeleton.html`, `receipt-order-summary-mobile.html`, and `receipt-order-summary-desktop.html`; used from `src/shop-single-step/receipt.html`. | Yes: `receipt_summary` controls title, scroll hint, and separate mobile/desktop order item template IDs. | Yes under promoted/all-page SDK lint. | Consider a shared receipt summary include across shop templates only if duplication becomes costly. | Watch |
| `shop-single-step` | Upsell selectors/actions | Shared composable set `_includes/upsell/*` (`upsell/offer.html` shell, `upsell_offer.type` stepper | tier-pills | tier-cards); used from the matching upsell pages. | Yes: `upsell_offer` controls package/selector/voucher ids and button copy; `upsell_bundle_tiers` controls tier ids, item JSON, vouchers, labels, and selected state. | Yes under promoted/all-page SDK lint. | Monitor future campaign-specific markup changes. | Watch |
| `shop-three-step` | Dynamic shipping step | `src/shop-three-step/assets/js/checkout-shop-three-shipping.js` renders shipping method radios from `sdk.getShippingMethods()`. | Runtime/API-driven rather than frontmatter-driven; fixture documents this as `runtime_shipping_source`. | Yes under promoted/all-page SDK lint. | Keep dynamic shipping separate from Olympus-style selector shipping. | Done |
| `shop-three-step` | Information-step order bump | `src/shop-three-step/information.html` uses `bump-check02.html` by default and can switch to check/product-card/switch/none variants. | Yes: `order_bump_variant` and `order_bump.check02` control the default shop bump package/copy; other bump variants share the same include contract, including `order_bump.check03` for the product-card bump. | Yes under promoted/all-page SDK lint. | Replace demo bump package refs from CampaignSpec/API or set `order_bump_variant: "none"`. | Done |
| `shop-three-step` | Upsell selectors/actions | Shared composable set `_includes/upsell/*` (`upsell/offer.html` shell, `upsell_offer.type` stepper | tier-pills | tier-cards); used from the matching upsell pages. | Yes: `upsell_offer` controls package/selector/voucher ids and button copy; `upsell_bundle_tiers` controls tier ids, item JSON, vouchers, labels, and selected state. | Yes under promoted/all-page SDK lint. | Monitor future campaign-specific markup changes. | Watch |
| `olympus-mv-single-step` | MV selector and variant slots | Include: `src/olympus-mv-single-step/_includes/mv-configurable-selector.html`; used from checkout. | Yes: `checkout_step` controls selector id, headings, and `selector_layout` (`grid` \| `vertical`); `packages.main_package` supplies the package id; `shipping_methods` supplies the starter's one shipping ref (`variant_slots[].vouchers` carries the 2+ free-shipping coupon); `variant_slots` controls bundle ids, quantity, optional per-slot `package_id` / `items_json` overrides, shipping method, labels, and selected state. `slot_personalization` (SDK 0.4.27) adds a per-slot `data-next-property` input for per-line custom text (shipped enabled here). MV selector CSS in shared `next-core.css`. | Yes under promoted/all-page SDK lint. | Monitor future campaign-specific markup changes. | Watch |
| `olympus-mv-two-step` | Select step and variant slots | Includes: `mv-selection-step.html` and `mv-slot-stage.html`; used from `src/olympus-mv-two-step/select.html`. | Yes: `select_step` and `checkout_step` keep selector ids aligned; `select_step.selector_layout` (`grid` \| `vertical`); `packages.main_package` supplies the package id; `shipping_methods` supplies the starter's one shipping ref (`variant_slots[].vouchers` carries the 2+ free-shipping coupon); `variant_slots` controls bundle ids, quantity, optional per-slot `package_id` / `items_json` overrides, shipping method, labels, and selected state. `slot_personalization` (SDK 0.4.27) supplies the per-slot personalization input on the select-step slots (shipped disabled here). | Yes under promoted/all-page SDK lint. | Monitor future campaign-specific markup changes. | Watch |
| `olympus-mv-*` | MV variant-picker (alternative selector) | Include: `variant-picker.html` + `assets/js/variant-picker.js` + `variant-picker-fixture.js` + `assets/css/variant-picker.css`; demoed on the standalone `variant-picker.html` page (not wired into checkout/select by default). **Additive alternative** to `mv-configurable-selector` / `mv-selection-step`: custom-JS slot rendering with per-variant swatch thumbnails + offline render fixture. Also shipped on `apollo-mv-single-step`. | Yes: `variant_picker` controls selector id, headings, `tiers` (quantity, labels, optional `shipping_method`/`shipping_id` → `data-next-shipping-id`, optional `vouchers` → `data-next-bundle-vouchers`), and the single declared `variants` source (`value`, `label`, `package_id`, `image`) feeding both swatches and the JS image/package map; `shipping_methods` supplies starter refs. | Yes under promoted/all-page SDK lint. | Variant-selection reference; per-tier shipping supported. Keep the `variants` source aligned with CampaignSpec per-variant package images. | Done |
| `olympus-mv-*` | MV and bundle upsell pages | Shared composable set `_includes/upsell/*` (`upsell_offer.type` mv | stepper | tier-pills | tier-cards); used from the matching MV upsell pages. | Yes: `upsell_offer` controls package/selector/button copy, `upsell_mv_tiers` controls MV quantity/voucher tiers, `slot_personalization` controls per-slot MV upsell text (same contract name as the MV checkout selector), `order_personalization` remains available for one shared upsell value / non-slot upsells (full-width field above the slot stage; keep its `property_key` distinct from the per-slot key since per-slot overrides the default on a shared key), and `upsell_bundle_tiers` controls standard bundle upsell item/voucher tiers. | Yes under promoted/all-page SDK lint. | Monitor future campaign-specific markup changes. | Watch |
| `olympus-mv-*` | Checkout payment and summary | Payment, express checkout, and summary includes have catalog wrappers in both MV families. | Partial/no MV-specific summary contract. | Yes under promoted checkout/select rendered scope and global all-page CI lint. | Add summary variant contract and receipt scope. | P2 |
| `olympus-mv-*` | Receipt/order confirmation | Includes: `receipt-skeleton.html` and `receipt-orders.html`; both MV receipt pages call the shared order-items include from mobile and desktop summaries. | Partial: fixtures document `receipt_summary`; receipt order items are include-owned, while full summary text remains page-local. | Yes under `npm run lint:sdk:ci` now that CI runs `--pages=all`. | Add a fuller `receipt_summary` frontmatter contract if receipt copy variants need it. | P2 |
| future shop-family variants | Checkout and upsell surfaces | Current first-class shop families have include-owned bumps, summaries, receipts, and bundle upsells. | Future variants should start from the nearest shop-single-step or shop-three-step contract. | Global all-page CI lint covers SDK wrapper safety; variant promotion still depends on catalog coverage. | Add a new family row only when a new shop variant introduces a distinct checkout or upsell structure. | Watch |

## Surface Types

These are the commerce-ready surfaces the library should enumerate and grow over time:

- Checkout shell
- Main product selector
- Tiered bundle selector
- Single-offer quantity selector
- MV configurable selector
- Variant slot controls
- Product media/gallery
- Price and discount display
- Promo/timer bar
- Express checkout
- Card payment block
- Contact/address fields
- Order bump
- Cart/order summary
- Upsell selector and accept/skip actions
- Receipt/order confirmation
- Trust/guarantee/support blocks

Each reusable surface should document:

- Template family
- Variant name
- Required SDK hooks
- Accepted frontmatter inputs
- Supported page types
- Responsive contract
- Quality checks
- Known failure modes

## Promotion Plan

Promote proven campaign-local work into template-family includes:

1. Shared frontmatter contracts for `price_display_variant` and promo/timer controls.
2. Extend receipt-summary frontmatter where future campaign variants need copy-level control beyond order item templates.
3. Add summary variant contracts only where the page layout can switch summary includes without nesting accordions or breaking responsive placement.
4. Add new family rows only when a future campaign introduces a distinct checkout, upsell, or receipt structure.
5. Keep all-page SDK lint green as new commerce surfaces are promoted.

The goal is not a small fixed set of templates. The goal is a growing library of commerce-ready surfaces that can be assembled into highly custom funnels while preserving SDK behavior.

## Lint Gates

- `npm run lint:sdk` keeps the default single-family scope (`apollo` checkout) when run without flags.
- `npm run lint:sdk:promoted` covers promoted checkout/select/upsell surfaces for `olympus`, `apollo`, `demeter`, `shop-single-step`, `shop-three-step`, `apollo-mv-single-step`, `olympus-mv-single-step`, and `olympus-mv-two-step`.
- `npm run lint:sdk:ci` covers all pages across all template families.
- `npm run lint:sdk:shop-single-step:all` covers checkout, upsell, and receipt pages for `shop-single-step`.
- `npm run lint:agent-contracts` validates the JSON catalog agent contracts and fixture shape.
- `node scripts/lint-sdk.mjs --scope=demeter --pages=all` covers checkout, upsell, and receipt pages for `demeter`.

Use `npm run lint:sdk:promoted:all` for a promoted-family all-page check during focused catalog work; CI already runs the full all-family all-page SDK lint.

## Intentional Variants (not drift)

Some shared includes legitimately differ across families by design. These lineages are **deliberate** — do **not** flag or auto-reconcile them in cross-family include-drift audits. (Machine-readable copy lives under `intentionalVariants` in `commerce-surface-catalog.json`.) Families not listed for an include do not ship that include. Verified 2026-06-26; regenerate by hashing each include body across families with the `next_component`/HTML-comment header and whitespace stripped — matching hashes share a lineage.

| Include | Lineages (families that share one body) |
|---|---|
| `bump-check01.html` | **all eight** — GENERATED from `_shared/checkout/` since #194 (byte-identical, `lint:shared`-enforced). Superset contract: `pricing_mode` + legacy `show_*` bools; `package_sync`/`sync_quantity` AND `product_sync` (product_id match for MV mains, wins when both set); per-family demo values live in page frontmatter |
| `bump-check02.html` | **all eight** — GENERATED from `_shared/checkout/` since #194 (byte-identical, `lint:shared`-enforced) |
| `bump-check03.html` | **all eight** — GENERATED from `_shared/checkout/` since #194 (byte-identical, `lint:shared`-enforced); unsynced product-card bump with optional PackageToggle line-item property field |
| `bump-switch01.html` | **all eight** — GENERATED from `_shared/checkout/` since #194 (byte-identical, `lint:shared`-enforced); intentionally never quantity-synced |
| `checkout-header.html` | **olympus + mv-pair** · **apollo-pair** (apollo + apollo-mv; trust-bar layout, CSS in next-core) · **demeter** · **shop-pair** (`checkout-header--lg` top bar) |
| `cart-summary03.html` | **apollo + olympus** (annotated reference) · **mv-trio + shop-pair** (shared body) · **demeter** (parameterized: heading/subtitle/feature_package) |
| `cart-summary04.html` | **olympus + apollo + demeter + mv-trio** · **shop-pair** (shop structural rewrite, 188 vs 143 lines) |
| `checkout-footer-links.html` | **shop-pair** (only these families ship it) |
| `footer.html` | **rest** (olympus, apollo, mv-trio, shop-pair) · **demeter** (`cc-medium` variant) |
