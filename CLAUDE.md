# Repo Memory — campaign-cart-starter-templates

## Repo Overview
This repo is the **active 0.4.x templates project** at the repository root.
The previous 0.3.x archive is no longer part of this working tree.

---

## Repo Purpose
A **complete, working campaign-kit project** that serves two purposes:
1. Full demo — clone it, `npm install` + `npm run dev`, all current templates work
2. Template library — developers copy individual `src/[slug]/` folders into their own kit projects

Templates follow SDK **0.4.x** patterns (`apollo`, `apollo-mv-single-step`, `olympus`, `olympus-mv-single-step`, `olympus-mv-two-step`, `demeter`, `shop-single-step`, `shop-three-step` today). **`apollo`** is the flagship single-step checkout family; **`apollo-mv-single-step`** is the flagship MV family.

## Developer Workflow (end users of this repo)
As of CPK **0.2.0**, `npx campaign-init` is a full scaffolder. In the developer's own project (which must already have a `package.json` — it warns to run `npm init -y` first), picking a template — via the interactive picker or `--template`/`--slug` flags — it:
1. Adds the kit npm scripts to `package.json`
2. Materializes the chosen template into `src/<slug>/` (renamed to the slug)
3. Seeds `_data/campaigns.json` with a full entry keyed by the slug
4. Writes the API key into `assets/config.js` when `--api-key` is passed
5. Optionally installs the AI-context doc with `--ai-context claude|codex|cursor|copilot` (see the rules-file note below)

It is conflict-safe: re-running for an existing slug errors unless `--overwrite` is passed. It can run fully non-interactively (`--non-interactive` / `--json`) for agents and CI. After scaffolding: `npm run dev` → interactive campaign picker; `npm run clone` → duplicate a campaign to a new slug.

Manual copy (template-library path, when not using the picker/flags): copy `src/[slug]/` into the project and copy the matching `_data/campaigns.json` entry by hand, updating slug + store URLs.

Note: the developer renames the folder to their product/campaign name (e.g. `wintergloves`), NOT the template name (e.g. `apollo`). The folder name becomes the slug and drives the URL: `campaign-domain.com/wintergloves/checkout`.

---

## campaigns.json
- **Project-level, not template-specific** — accumulates all campaigns a developer adds
- `_data/campaigns.json` is a reference file for all current templates; entries stay **lean** — no entry carries the optional analytics vendor block (absent = off per the gate idiom); the canonical key list + copy-paste block lives in `_shared/analytics/README.md`, and campaigns add keys at will
- **Format:** keyed by slug — `{ "my-campaign": { "name": "...", ... } }` (not the old array format `{ "campaigns": [...] }`)
- Fields: `name`, `description`, `entry_url`, `sdk_version`, `store_name`, `store_url`, `store_terms`, `store_privacy`, `store_contact`, `store_returns`, `store_shipping`, `store_phone`, `store_phone_tel`; optional layout analytics: `gtm_id`, `fb_pixel_id`; optional social share: `og_image` (see `docs/campaign-page-kit-template-context.md`)
- `description` doubles as the default Open Graph / Twitter description; `og_image` is the share-card image URL (default `""` → image tags omitted, same empty-string convention as `gtm_id`/`fb_pixel_id`)
- `entry_url` — optional; the page slug `npm run dev` opens (e.g. `"presell"`)
- slug drives URL: `campaign-domain.com/[slug]/page`

## npm scripts
- `npm run dev` — interactive campaign picker + dev server (picks ONE campaign to preview)
- `npm run build` — builds ALL campaigns in `src/` to `_site/`
- `npm run start` — interactive launcher menu (dev / compress / clone / config)
- `npm run clone` — duplicate a campaign to a new slug
- `npm run config` — set API key for a campaign
- `npm run compress` — compress images; `npm run compress:preview` shows savings without writing
- `npm run migrate` — migrate `campaigns.json` from old array format to current key-based format
- `_site/` is gitignored

## Dev server preview URLs (localhost:3000)

### 0.4.x templates

| Template | Pages |
|----------|-------|
| apollo | /apollo/presell/ · /apollo/landing/ · /apollo/checkout/ · /apollo/upsell-bundle-stepper/ · /apollo/upsell-bundle-tier-pills/ · /apollo/upsell-bundle-tier-cards/ · /apollo/upsell-single/ · /apollo/upsell-vsl/ · /apollo/receipt/ |
| apollo-mv-single-step | /apollo-mv-single-step/presell/ · /apollo-mv-single-step/landing/ · /apollo-mv-single-step/checkout/ · /apollo-mv-single-step/variant-picker/ · /apollo-mv-single-step/upsell-mv/ · /apollo-mv-single-step/upsell-bundle-stepper/ · /apollo-mv-single-step/upsell-bundle-tier-pills/ · /apollo-mv-single-step/upsell-bundle-tier-cards/ · /apollo-mv-single-step/upsell-single/ · /apollo-mv-single-step/upsell-vsl/ · /apollo-mv-single-step/receipt/ |
| olympus | /olympus/presell/ · /olympus/landing/ · /olympus/checkout/ · /olympus/upsell-bundle-stepper/ · /olympus/upsell-bundle-tier-pills/ · /olympus/upsell-bundle-tier-cards/ · /olympus/upsell-single/ · /olympus/upsell-vsl/ · /olympus/receipt/ |
| olympus-mv-single-step | /olympus-mv-single-step/presell/ · /olympus-mv-single-step/landing/ · /olympus-mv-single-step/checkout/ · /olympus-mv-single-step/variant-picker/ · /olympus-mv-single-step/upsell-mv/ · /olympus-mv-single-step/upsell-bundle-stepper/ · /olympus-mv-single-step/upsell-bundle-tier-pills/ · /olympus-mv-single-step/upsell-bundle-tier-cards/ · /olympus-mv-single-step/upsell-single/ · /olympus-mv-single-step/upsell-vsl/ · /olympus-mv-single-step/receipt/ |
| olympus-mv-two-step | /olympus-mv-two-step/presell/ · /olympus-mv-two-step/landing/ · /olympus-mv-two-step/select/ · /olympus-mv-two-step/checkout/ · /olympus-mv-two-step/variant-picker/ · /olympus-mv-two-step/upsell-mv/ · /olympus-mv-two-step/upsell-bundle-stepper/ · /olympus-mv-two-step/upsell-bundle-tier-pills/ · /olympus-mv-two-step/upsell-bundle-tier-cards/ · /olympus-mv-two-step/upsell-single/ · /olympus-mv-two-step/upsell-vsl/ · /olympus-mv-two-step/receipt/ |
| demeter | /demeter/presell/ · /demeter/landing/ · /demeter/checkout/ · /demeter/upsell-bundle-stepper/ · /demeter/upsell-bundle-tier-pills/ · /demeter/upsell-bundle-tier-cards/ · /demeter/upsell-single/ · /demeter/upsell-vsl/ · /demeter/receipt/ |
| shop-single-step | /shop-single-step/presell/ · /shop-single-step/landing/ · /shop-single-step/checkout/ · /shop-single-step/upsell-bundle-stepper/ · /shop-single-step/upsell-bundle-tier-pills/ · /shop-single-step/upsell-bundle-tier-cards/ · /shop-single-step/upsell-single/ · /shop-single-step/upsell-vsl/ · /shop-single-step/receipt/ |
| shop-three-step | /shop-three-step/presell/ · /shop-three-step/landing/ · /shop-three-step/information/ · /shop-three-step/shipping/ · /shop-three-step/billing/ · /shop-three-step/upsell-bundle-stepper/ · /shop-three-step/upsell-bundle-tier-pills/ · /shop-three-step/upsell-bundle-tier-cards/ · /shop-three-step/upsell-single/ · /shop-three-step/upsell-vsl/ · /shop-three-step/receipt/ |
| landing | /landing/index/ |

### Live Netlify previews (0.4.x)

Base URL: `https://nextcommerce-campaign-templates.netlify.app` — append the localhost paths above (always trailing slash).

| Template | Links |
|----------|-------|
| apollo | [presell](https://nextcommerce-campaign-templates.netlify.app/apollo/presell/) · [landing](https://nextcommerce-campaign-templates.netlify.app/apollo/landing/) · [checkout](https://nextcommerce-campaign-templates.netlify.app/apollo/checkout/) · [upsell-bundle-stepper](https://nextcommerce-campaign-templates.netlify.app/apollo/upsell-bundle-stepper/) · [upsell-bundle-tier-pills](https://nextcommerce-campaign-templates.netlify.app/apollo/upsell-bundle-tier-pills/) · [upsell-bundle-tier-cards](https://nextcommerce-campaign-templates.netlify.app/apollo/upsell-bundle-tier-cards/) · [upsell-single](https://nextcommerce-campaign-templates.netlify.app/apollo/upsell-single/) · [upsell-vsl](https://nextcommerce-campaign-templates.netlify.app/apollo/upsell-vsl/) · [receipt](https://nextcommerce-campaign-templates.netlify.app/apollo/receipt/) |
| apollo-mv-single-step | [presell](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/presell/) · [landing](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/landing/) · [checkout](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/checkout/) · [variant-picker](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/variant-picker/) · [upsell-mv](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/upsell-mv/) · [upsell-bundle-stepper](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/upsell-bundle-stepper/) · [upsell-bundle-tier-pills](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/upsell-bundle-tier-pills/) · [upsell-bundle-tier-cards](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/upsell-bundle-tier-cards/) · [upsell-single](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/upsell-single/) · [upsell-vsl](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/upsell-vsl/) · [receipt](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/receipt/) |
| olympus | [presell](https://nextcommerce-campaign-templates.netlify.app/olympus/presell/) · [landing](https://nextcommerce-campaign-templates.netlify.app/olympus/landing/) · [checkout](https://nextcommerce-campaign-templates.netlify.app/olympus/checkout/) · [upsell-bundle-stepper](https://nextcommerce-campaign-templates.netlify.app/olympus/upsell-bundle-stepper/) · [upsell-bundle-tier-pills](https://nextcommerce-campaign-templates.netlify.app/olympus/upsell-bundle-tier-pills/) · [upsell-bundle-tier-cards](https://nextcommerce-campaign-templates.netlify.app/olympus/upsell-bundle-tier-cards/) · [upsell-single](https://nextcommerce-campaign-templates.netlify.app/olympus/upsell-single/) · [upsell-vsl](https://nextcommerce-campaign-templates.netlify.app/olympus/upsell-vsl/) · [receipt](https://nextcommerce-campaign-templates.netlify.app/olympus/receipt/) |
| olympus-mv-single-step | [presell](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-single-step/presell/) · [landing](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-single-step/landing/) · [checkout](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-single-step/checkout/) · [variant-picker](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-single-step/variant-picker/) · [upsell-mv](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-single-step/upsell-mv/) · [upsell-bundle-stepper](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-single-step/upsell-bundle-stepper/) · [upsell-bundle-tier-pills](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-single-step/upsell-bundle-tier-pills/) · [upsell-bundle-tier-cards](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-single-step/upsell-bundle-tier-cards/) · [upsell-single](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-single-step/upsell-single/) · [upsell-vsl](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-single-step/upsell-vsl/) · [receipt](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-single-step/receipt/) |
| olympus-mv-two-step | [presell](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/presell/) · [landing](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/landing/) · [select](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/select/) · [checkout](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/checkout/) · [variant-picker](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/variant-picker/) · [upsell-mv](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/upsell-mv/) · [upsell-bundle-stepper](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/upsell-bundle-stepper/) · [upsell-bundle-tier-pills](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/upsell-bundle-tier-pills/) · [upsell-bundle-tier-cards](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/upsell-bundle-tier-cards/) · [upsell-single](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/upsell-single/) · [upsell-vsl](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/upsell-vsl/) · [receipt](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/receipt/) |
| demeter | [presell](https://nextcommerce-campaign-templates.netlify.app/demeter/presell/) · [landing](https://nextcommerce-campaign-templates.netlify.app/demeter/landing/) · [checkout](https://nextcommerce-campaign-templates.netlify.app/demeter/checkout/) · [upsell-bundle-stepper](https://nextcommerce-campaign-templates.netlify.app/demeter/upsell-bundle-stepper/) · [upsell-bundle-tier-pills](https://nextcommerce-campaign-templates.netlify.app/demeter/upsell-bundle-tier-pills/) · [upsell-bundle-tier-cards](https://nextcommerce-campaign-templates.netlify.app/demeter/upsell-bundle-tier-cards/) · [upsell-single](https://nextcommerce-campaign-templates.netlify.app/demeter/upsell-single/) · [upsell-vsl](https://nextcommerce-campaign-templates.netlify.app/demeter/upsell-vsl/) · [receipt](https://nextcommerce-campaign-templates.netlify.app/demeter/receipt/) |
| shop-single-step | [presell](https://nextcommerce-campaign-templates.netlify.app/shop-single-step/presell/) · [landing](https://nextcommerce-campaign-templates.netlify.app/shop-single-step/landing/) · [checkout](https://nextcommerce-campaign-templates.netlify.app/shop-single-step/checkout/?forcePackageId=1:1) · [upsell-bundle-stepper](https://nextcommerce-campaign-templates.netlify.app/shop-single-step/upsell-bundle-stepper/?forcePackageId=1:1) · [upsell-bundle-tier-pills](https://nextcommerce-campaign-templates.netlify.app/shop-single-step/upsell-bundle-tier-pills/?forcePackageId=1:1) · [upsell-bundle-tier-cards](https://nextcommerce-campaign-templates.netlify.app/shop-single-step/upsell-bundle-tier-cards/?forcePackageId=1:1) · [upsell-single](https://nextcommerce-campaign-templates.netlify.app/shop-single-step/upsell-single/?forcePackageId=1:1) · [upsell-vsl](https://nextcommerce-campaign-templates.netlify.app/shop-single-step/upsell-vsl/?forcePackageId=1:1) · [receipt](https://nextcommerce-campaign-templates.netlify.app/shop-single-step/receipt/?forcePackageId=1:1) |
| shop-three-step | [presell](https://nextcommerce-campaign-templates.netlify.app/shop-three-step/presell/) · [landing](https://nextcommerce-campaign-templates.netlify.app/shop-three-step/landing/) · [information](https://nextcommerce-campaign-templates.netlify.app/shop-three-step/information/?forcePackageId=1:1) · [shipping](https://nextcommerce-campaign-templates.netlify.app/shop-three-step/shipping/?forcePackageId=1:1) · [billing](https://nextcommerce-campaign-templates.netlify.app/shop-three-step/billing/?forcePackageId=1:1) · [upsell-bundle-stepper](https://nextcommerce-campaign-templates.netlify.app/shop-three-step/upsell-bundle-stepper/?forcePackageId=1:1) · [upsell-bundle-tier-pills](https://nextcommerce-campaign-templates.netlify.app/shop-three-step/upsell-bundle-tier-pills/?forcePackageId=1:1) · [upsell-bundle-tier-cards](https://nextcommerce-campaign-templates.netlify.app/shop-three-step/upsell-bundle-tier-cards/?forcePackageId=1:1) · [upsell-single](https://nextcommerce-campaign-templates.netlify.app/shop-three-step/upsell-single/?forcePackageId=1:1) · [upsell-vsl](https://nextcommerce-campaign-templates.netlify.app/shop-three-step/upsell-vsl/?forcePackageId=1:1) · [receipt](https://nextcommerce-campaign-templates.netlify.app/shop-three-step/receipt/?forcePackageId=1:1) |
| landing | [index](https://nextcommerce-campaign-templates.netlify.app/landing/index/) |

## File Structure
```
repo-root/
├── _data/
│   └── campaigns.json          ← reference: all current 0.4.x templates (lean entries; vendor keys documented in _shared/analytics/README.md)
├── src/
│   ├── apollo/
│   ├── apollo-mv-single-step/
│   ├── demeter/
│   ├── olympus/
│   ├── olympus-mv-single-step/
│   ├── olympus-mv-two-step/
│   ├── shop-single-step/
│   ├── shop-three-step/
│   └── landing/               ← composable section library (`apollo/presell.html` + `apollo/landing.html` are the full-funnel examples)
├── templates.json              ← CPK template picker registry. Fetched remotely by next-campaign-page-kit to populate the template picker UI. Must stay in sync with src/ — add/remove/deprecate entries here whenever a template family is added, removed, or retired.
└── package.json                ← kit scripts + next-campaign-page-kit dependency
```

## Adding a new template family
When adding a new `src/<slug>/` family, update these together or the **`lint-sdk` CI gate** fails. That job checks next-core and NEXT logo parity, generated shared assets, verification-evidence shape and coverage, the built SDK markup, and finally reports verification freshness as an informational warning. Freshness warnings self-heal, with no human in the loop, via the `refresh-template-verification` workflow (`.github/workflows/refresh-template-verification.yml`): after every green `lint:sdk` run on `main` with stale evidence it regenerates `template-verification.json`, pushes `bot/recertify-template-evidence`, **opens the re-certification PR itself, and arms auto-merge** so the PR lands once `lint-sdk` passes. It authenticates as the org-owned **`next-recertify-bot` GitHub App** (PR #164) — App-token PRs trigger CI normally, unlike the default `github.token`. So an ordinary recertification is invisible: the record of it is the merge in history, not a PR waiting in the queue. Both automated steps degrade rather than fail — if `gh pr create` is ever refused the run stays green and **comments on the source PR** (the one whose merge staled the evidence) with a compare link to open the PR by hand (direct pushes with no PR get the link in the run's step summary), and if the repo's *Allow auto-merge* setting is ever turned off the merge request is refused, one line is logged, and the PR waits for a human. Mechanical facts only — `campaigns_os_status` stays a human decision; manual path: `npm run refresh:template-verification`. History and trade-offs: issues #131/#163 (token strategy, closed) and PRs #139 → #164 → #162.
1. `_data/campaigns.json` — add the current campaign metadata and SDK version. This is the canonical SDK-version source.
2. `templates.json` — add the picker-registry entry (see File Structure note above). This is the canonical distribution source.
3. `docs/commerce-surface-catalog.json` — add the family when it is a commerce template rather than a section library.
4. `template-verification.json` — add the family with its Campaigns OS status. An evidence reference is optional until the family has passed a recorded verification run.
5. `scripts/lint-next-core-sync.mjs` and `scripts/lint-next-logo-sync.mjs` — add the slug to their family lists and match the canonical shared assets.
6. `scripts/sync-shared.mjs` — add the slug to the `FAMILIES` list, then run `npm run sync:shared` so the new family gets the shared analytics and checkout files. The `lint:shared` gate asserts every family matches the canonical `_shared/` source. (`src/landing/` is intentionally excluded where its files are commented-out examples.)
7. Preview-URL / inventory tables in this file and `README.md`, if you want it listed.

### Template Reference proof — recapture on UI change (PR #138)

`docs/template-references/<family>/` holds hash-pinned, full-page screenshots that **Campaigns OS consumes as the design baseline** for template-backed pages — pages whose spec says "use the template as-is" with no bespoke HTML source. Each published family registers a `templateReference` block in `docs/commerce-surface-catalog.json` (family, `version`, `source_commit`, per-viewport paths, dimensions, SHA-256 hashes). Campaigns OS fails closed: a family without published proof gets a "missing Template Reference proof" report, never an invented baseline. Currently published: **`apollo`** (checkout, desktop 1440 + mobile 390).

`npm run lint:agent-contracts` (a step in the required `lint-sdk` CI job, full-depth checkout) enforces two layers:
- **Hard gate:** the committed PNGs must match their recorded dimensions and SHA-256 hashes — the catalog and the artifacts cannot drift apart silently.
- **Staleness warning (informational, surfaces as a PR annotation):** for each family with a `templateReference`, git is asked whether render-affecting sources — `src/<family>/`, `_shared/` (watched whole, deliberately over-broad), and the canonical `next-core.css` — changed since `source_commit`. Markdown is filtered out. The hard gate **cannot detect** a UI change that makes the screenshots lie; only this warning does.

**When the warning fires on your PR**, resolve it one of two ways (full steps in `docs/template-references/<family>/README.md`):
- The render changed → recapture per the README (headless Chromium, animations frozen, full-page at 1440×900 / 390×844 viewports), update dimensions/hashes/`source_commit`/`version` in the catalog.
- The render did not change (non-visual edit) → re-stamp `source_commit` and leave the PNGs alone. Stamp a commit that will still exist after merge (the `origin/main` tip your branch is based on), not your branch's own commit: this repo squash-merges, so a branch SHA is gone once the PR lands and the lint then reports the stamp as "not present in this clone" on every CI run.

The live Netlify demo URLs are conveniences for humans, **never** the baseline — the live page is non-deterministic (countdown timer, API-priced bundles, CDN SDK) and moves with every merge, so it can't witness a regression. The pinned image is the contract.

### `next-core.css` — shared across all eight families

Every template family ships a **byte-identical** copy of `src/olympus/assets/css/next-core.css`. The `lint:next-core` CI gate enforces this. To change core for all families: edit that canonical file (lint anchor at `src/olympus/assets/css/next-core.css`), then copy it to every family's `assets/css/next-core.css` (all eight slugs in `scripts/lint-next-core-sync.mjs`).

**Promoted checkout component styles** — Apollo, Apollo MV, and Olympus MV checkout UI (promo banner / countdown timer, checkout header, product heading, as-seen-in, reviews slider, guarantee, checkout reveal, Apollo bundle cards, MV selector layout) lives in the appended block at the end of `next-core.css`. Do **not** add per-page CSS links for these on Apollo/Apollo MV checkout — only CDN deps like Swiper and route-specific files (`variant-picker.css`, `exit-intent-popup.css`, landing/presell `tokens.css`) stay outside core.

### `_shared/analytics/` — canonical analytics source (generated into every family)

The Route C analytics capability (GTM + Meta Pixel + the direct **GA4 / Axon / Taboola / Triple Whale / TikTok / Northbeam / Snapchat / Pinterest** adapters) is maintained in **one** place — `_shared/analytics/` at the repo root (outside `src/`, so the build never treats it as a slug) — and **generated into every family** by `scripts/sync-shared.mjs`:
- `_shared/analytics/_includes/{analytics-head,analytics-body}.html` → each `src/<family>/_includes/`
- `_shared/analytics/js/{next-forwarder-core,<vendor>.adapter}.js` → each `src/<family>/assets/js/`

Edit the file in `_shared/analytics/`, then `npm run sync:shared` (writes the per-family copies with a `GENERATED …` header) and `npm run lint:shared` (CI drift gate — same discipline as `lint:next-core`). The same script/gate also syncs **`_shared/upsell/`** — the composable upsell partial set (`_includes/upsell/*.html` → each family's `_includes/upsell/`) plus `upsells.js` / `payment-logos.js` (→ `assets/js/`); `upsells-mv.js` stays per-family — **`_shared/mv/`** — the one root generated into the three MV families only (`mv-swatches-config.html` → `_includes/`, `mv-variant-swatches.js` → `assets/js/`) — and **`_shared/checkout/`** — the canonical `payment-methods.html` (`method_order` + `default_method` args / `payment_methods.*` frontmatter since #201: radio order is a comma list with unlisted methods appended canonically; a non-credit default is applied by an inline once-per-session script after `next:initialized`, because the SDK's `initializePaymentForms` snaps selection to its checkout store — express methods still reset to card on reload by SDK design, and a runtime-hidden default is ignored) + `payment-logos.html` partials **and the four order-bump partials** (`bump-check01.html`, `bump-check02.html`, `bump-check03.html`, `bump-switch01.html` — consolidated from per-family copies in issue #194; `bump-check01` carries the superset contract: `pricing_mode` + legacy `show_*` bools, both `package_sync`/`sync_quantity` and `product_sync` models with product_sync winning, `is_upsell` dual-sourced arg/frontmatter; per-family demo values like MV's package 77 / product_sync 400 live in each page's `order_bump.*` frontmatter, not the partial) (`_includes/`, GENERATED header), the build-time **`promo-banner.html`** (issue #233: replaced the post-paint `<promo-banner>` web component in every family; `promo_banner` frontmatter, `variant: slim | classic`, absent = nothing rendered, `?banner=n` / `?topbar=` applied by an inline pre-paint script — never `data-next-hide` or a deferred script, which collapse it after paint) and the wallet / card-brand SVGs (`images/` → each family's `assets/images/`, byte-identical, no header since SVGs open with an XML declaration). Edit `_shared/checkout/_includes/`, never a family copy. The `js/` files are kept **byte-identical to `analytics-tracking-docs/examples/`** so re-syncing from the upstream reference is a straight copy — enforced by `npm run lint:upstream` (`scripts/lint-upstream-analytics.mjs`; advisory/local-only — it needs the sibling `analytics-tracking-docs` checkout, so it SKIPs when absent, e.g. in CI. Fix upstream first, copy here, then `sync:shared`). `_shared/analytics/README.md` has the vendor→id table.

**Off by default; toggle = id presence.** The capability is inert until a campaign sets the vendor's id in `campaigns.json` (`ga4_id`, `axon_event_key`, `taboola_account_id` — **numeric**, injected unquoted per Taboola's own snippet so a non-numeric value is a JS syntax error, `triplewhale_name` + optional `triplewhale_platform` (default `custom-msp`; `SHOPIFY` for shop-sync stores — then block `dl_purchase, dl_upsell_purchase` via `triplewhale_blocked_events` or TW double-counts against its native Shopify feed), `tiktok_pixel_id`, `northbeam_client_id`, `snap_pixel_id`, `pinterest_tag_id`; plus `gtm_id`/`fb_pixel_id` (+ optional `meta_advanced_matching_enabled`), and `rudderstack_write_key` + `rudderstack_dataplane_url` — **both** required; RudderStack is an SDK-provider vendor like GTM/Meta, loader-only in the partial (no forwarder adapter), and also needs `analytics.providers.rudderstack.enabled: true` in `config.js`). The shared `next-forwarder-core.js` loads once when **any** id is set; each adapter loads only when its own id is set. Per-campaign `*_allowed_events`/`*_blocked_events` tune which `dl_*` events forward; PII/identity (`*_enabled` flags) is off unless set. Axon's purchase `user_data` is opt-in the same way (`axon_send_user_data: "true"`, matching the `applovin-axon` app), and Axon needs an integer `axon_item_category_id` because the SDK's text `item_category` gets a 400 (regression test `npm run test:axon-adapter`). The `accepts_marketing` gate on identity is **per adapter** (`contactRequiresMarketingConsent` / `contactOnFieldEntry` / `contactOnOrder` on the adapter registration): that checkbox is the newsletter opt-in, not a precondition of the prospect cart, so ad-platform advanced matching (TikTok/Snap/Pinterest) stays behind it (prospect-cart source only) while attribution vendors (Northbeam `identify`, Triple Whale `Contact`) fire regardless and also on valid checkout email/phone field entry — they join a backend order (Shopify Connector on Shop Sync) to the session by email, and gating that on the newsletter box caps the match rate at the opt-in rate. Triple Whale also sets `contactOnOrder` (#280): one `Contact` from `dl_purchase`'s `user_properties` on the page after the order, sent before the allow/block lists (so a blocked purchase still yields it) and never a purchase, because an express wallet shopper may type nothing into the form; Northbeam does not set it (unconfirmed there). Regression test `npm run test:forwarder-core`. Northbeam on Shop Sync: `northbeam_blocked_events: "dl_purchase, dl_upsell_purchase"` + identity (mirrors the TW shop-sync note). Table + rationale in `_shared/analytics/README.md`. Authoring intent is *intended* to live upstream in the campaigns-os `AnalyticsContract` and compile to these `campaigns.json` ids — **that compiler is not built yet** (audit 2026-07-08: the contract is validation-only and doesn't model these vendors as first-class providers; design + rationale in `analytics-tracking-docs/campaigns-os-analytics-contract-mapping.md`). The template only ever reads the id (one source of truth, no second runtime flag). Adapter mapping is regression-tested by `analytics-tracking-docs/examples/_harness/`.

**Gate idiom — guard against absent AND empty.** Analytics blocks are gated `{% if campaign.<id> and campaign.<id> != "" %}` (not bare `!= ""`): LiquidJS treats a **missing** field as `undefined`, and `undefined != ""` is **truthy**, so a family/clone without the field would otherwise render a broken empty-id pixel. The existence guard makes absent OR empty = off. The multi-vendor loader uses a `{%- capture -%}` of all ids + a single `!= ""` check because LiquidJS has no parentheses and evaluates `and`/`or` right-to-left (a chained `or` of guarded terms is unreliable).

### Apollo template family (`apollo`, `apollo-mv-single-step`) — flagship

**`apollo`** — **recommended default** single-step checkout: Apollo direct-response layout (trust-bar header, product heading, promo-banner / countdown-timer partials, as-seen-in, reviews slider, guarantee, optional checkout reveal) plus an include-driven tiered bundle selector with interchangeable card styles.

**`apollo-mv-single-step`** — **recommended default** for variant products: MV commerce surfaces (configurable selector, variant slots, MV upsell, variant-picker reference) with the Apollo checkout shell and `checkout-apollo-mv-full.js` runtime.

**`olympus`** / **`olympus-mv-*`** — still supported; classic os-card tier layout and native MV dropdown selector respectively. Use when a design explicitly matches that older shape.

Key frontmatter knobs:

| Knob | Families | Values / notes |
|------|----------|----------------|
| `bundle_card_style` | `apollo` | `product` (default) · `classic` · `tiles` — dispatches via `bundle-selector.html` → `bundle-card.html` |
| `selector_layout` | MV families | Under `checkout_step` or `select_step`: `grid` (default) · `vertical` — adds `mv-cards--vertical` |
| `selector_order_bump_variant` | `apollo`, `apollo-mv-single-step` | `check03` or `none` — product-card bump below selector; config in `order_bump.check03.*` only |
| `order_bump_variant` | all checkout families | Form-section `.order-bumps` slot only — not the selector-area bump |
| `checkout_reveal` | `apollo`, `apollo-mv-single-step` | `true` hides payment form until Add to Cart; panel is off-screen (not `display:none`) for Spreedly |
| `address_form.label_style` | all eight checkout families | `inset` (default) · `floating` · `static` — label style for the SDK address blocks (`data-next-address="shipping|billing"`, every family since the 0.4.41 rollout) and the hand-written contact fields together; include arg `label_style=` on `shipping-address-form` / `billing-address-form` / `customer-info-form` wins |
| `address_form.gated` | all eight checkout families | `true` (apollo, apollo-mv, olympus, olympus-mv ×2) = only the Address field until an address is typed, then the rest appear; `false` (demeter, shop-single-step, shop-three-step) = every field visible. Renders `cc-gated` / `cc-ungated` on the shipping block (include arg `gated=` wins on the partial); the SDK's own half-gating (Apartment shown, City/State/Postal hidden) is never rendered bare. Rules in the "SDK address blocks" section of `next-core.css` |
| Coupon badge on bundle cards | `apollo` `product`/`classic` | `data-next-discounts="voucher"` + `cart.hasCoupon()` shows `+{discount.percentage}`; `tiles` omits badge (pricing only) |
| `vouchers` on a tier | all tiered selectors (`bundles[]`, `variant_slots[]`, `variant_picker.tiers[]`) | coupon code(s) → `data-next-bundle-vouchers`: applied while that card is selected, removed when not. Tier shipping price = **one** method (`shipping_methods.standard`, priced at the highest rate) + a `shipping_percentage` Code Offer on the cheaper tiers (demo: `FREESHIP` on 2x/3x). The shop families have no tier cards, so no card coupon; `shop-three-step`'s shipping step lists the campaign's methods for the shopper to choose. Docs: "Shipping by tier" in `docs/campaign-page-kit-template-context.md` |

**`upsell-single`** (all eight commerce families) — single-offer upsell: one package, fixed price, accept or skip, no tiers. Composed from the shared upsell partial set (`upsell/offer.html` with `upsell_offer.type: single` + `upsell/body.html` + `upsell/closing-cta.html`; surface token `single`). Frontmatter: `upsell_offer` (+ optional `voucher` → hidden linked bundle selector, prices read `bundle.<selector_id>.*`), `offer_features`, `offer_comparison`, `offer_steps`, `guarantee_note`, `countdown_timer`, `announcement_text`, `pricing_mode` (`full_price` default — one row, per the shared commerce contract · `discounted`: struck compare + % badge + price · `compare_at`; every demo page opts into `discounted`). Demo copy is a protection plan; every string is an override. Drone-campaign families demo package 12 + `LIFE50`; MV families demo package 77 with no voucher.

### Composable upsell partials (all eight families)

Every upsell page in every family is assembled from **one interchangeable partial set** — canonical source `_shared/upsell/`, generated into every `src/<family>/_includes/upsell/` by `npm run sync:shared` and guarded by `lint:shared` (byte-identical, no per-family exceptions), selected and filled from frontmatter. A bundle upsell, the single-offer upsell and the long-form VSL upsell are the same includes with different data (`upsell-bundle-stepper.html` vs `upsell-vsl.html` share `upsell_offer.type: stepper`). Page order:

```
upsell/announcement.html   announcement_text (+ announcement_variant: primary | danger | success | dark | light)
upsell/header-bar.html     variant: steps (default) | logo
upsell/hero.html           upsell_hero.variant: band (title · offer · suboffer) | card (short band + white card: heading · text · countdown_timer) | plain (centered h1 · text on the surface colour — pairs with upsell_layout.style: box)
countdown-timer.html       (band pages include it directly; the hero card embeds it)
upsell/offer.html          upsell_offer.type: tier-cards | tier-pills | stepper | single | mv   ← the shell (include arg offer_type= overrides)
  ├ upsell/offer-context.html   resolves offer / package_id / selector_id / price paths / tiers ONCE (assign shares scope; upsell/offer-tier.html resolves one tier per loop index)
  ├ display-only selector       tier-cards · tier-pills · mv → bundle.upsell-bundle-1x.* pinned for hero copy — OUTSIDE the offer
  │                             single + voucher → hidden linked selector (data-next-bundle-selector-id on the wrapper) — OUTSIDE
  └ [data-next-upsell="offer"]  (the ONLY SDK offer wrapper on the page)
      ├ upsell/offer-selector.html   hidden state machine (pills / stepper card w/ qty attrs / mv configurable cards + slot <template>) — FIRST in-offer selector
      ├ content column: upsell-offer-heading (pretitle · title · rating · optional heading_prices strip) → upsell-video (own include, when upsell_video is set) → upsell-offer-bullets → upsell-offer-controls (the ONLY per-type piece) → upsell-offer-prices (pricing_mode) → upsell-cta (accept · cta_note · upsell/ships-info [ships_info { icon, flag, text }] · payment-logos.html [shared with checkout — one <img data-payment-logo=code> per method; initPaymentLogos() in js/payment-logos.js (load on every page that includes it) reveals the ones in next.getCampaignData().available_payment_methods + available_express_payment_methods on next:initialized (supported SDK call only — no storage reads; the campaign API round-trip is ~200ms so cards-only-until-init is not visible). Cards: the platform exposes one `bankcard` code and the merchant's gateway accepted_card_types list never reaches the campaign payload, so bankcard shows visa/mastercard/american_express/discover by default and diners_club/jcb/maestro/dankort are opt-in via payment_flags.show_<brand> (platform codes); any brand can be forced off; payment_flags.show_<code> true|false is a per-method override; style: flat = legacy sprite]) → upsell-guarantees
      ├ media column:   upsell-offer-media (upsell_layout.media: carousel | image | grid | video | none — the swiper area; video reads media_video, a second object with the upsell_video contract, so the content-column VSL and a media-column video can coexist; carousel knobs swiper_aspect / swiper_thumb_aspect / swiper_fit / swiper_thumbs_per_view) + payment logos
      └ upsell/decline.html
upsell/body.html           upsell_body[]: { type: reviews | features | comparison | steps } → upsell-reviews / -features / -comparison / -steps
upsell/closing-cta.html  closing_cta.variant: cta | card (+ title, note, background: surface | tint | none, show_guarantees) — accept/skip are data-upsell-proxy buttons that add whatever was selected in the main offer; no quantity control here by design
footer.html
```

Rules that keep the SDK happy:
- **One offer wrapper per page.** `UpsellEnhancer` resolves the bundle to add from the *first* `[data-next-bundle-selector]` inside its own `[data-next-upsell="offer"]`, so the closing CTA never gets a second wrapper. `upsell/closing-cta.html` renders `data-upsell-proxy="add|skip"` and `initUpsellProxyActions()` (`upsells.js`, self-initialising) clicks the real in-offer action. Display-only / voucher selectors stay outside the wrapper; the hidden state selector is rendered first inside it.
- **Switching `upsell_offer.type` alone always yields a working selector.** Per-type inputs: `single` → `package_id` (+ `voucher`); `stepper` → `package_id` (+ `items_json`, `vouchers_json`, `default/min/max_quantity`); `tier-cards` / `tier-pills` → `package_id` + `upsell_bundle_tiers[]`; `mv` → `package_id` + `upsell_mv_tiers[]` + `upsells-mv.js`. When the tiers array is absent, `upsell/offer-context.html` generates `offer.tier_count` (default 3) tiers from `package_id` — ids `<selector_id>-<n>x`, items `{packageId, quantity: n}`, `offer.vouchers_json` (default `["UP50"]`) on every tier, labels "Buy n" — via the shared `upsell/offer-tier.html` resolver that the selector and controls loops both call. Declare `upsell_bundle_tiers` only when tiers need distinct vouchers, labels or hints.
- **`upsell_layout`** — `style: card` (default: the bundle look — band overlap, shadowed container, content card with bullets/ships-info/decline) or `style: box` (the upsell-single look — bordered `upsell-container--box` in a surface section, image left `cc-medium`, centered `cc-fluid` copy, rating-first heading with the % badge, inline `Yours Today` price, `cc-sm` button with the live price, no bullets/ships-info/visible decline unless `show_bullets` / `show_decline`; with `show_decline` off the in-offer skip still renders, hidden, because the closing card's decline proxies to it and `lint:sdk` fails a proxy with no target); `media_width: narrow | medium | wide` (box style column width), `media_align: center | top | sticky` (sticky needs `boxed: false`; the shadowed container clips it), `decline_position: below | column` (decline under the whole offer, or inside the content column after the CTA / guarantees), `boxed` (false = no card/shadow; pair with `upsell_hero.variant: card`), `media`, `media_position` (`right` default = content left; `left` adds `cc-media-left`), `show_bullets`, `show_ships_info`, `show_payment_logos`.
- **`upsell_video`** — native `<video>` (`src`, `poster`, `title`, `autoplay` default true → `autoplay muted`, `loop`, `controls`, `preload` default `metadata` when autoplaying / `none` when `autoplay: false` so only the poster loads until play, `id`); no Plyr / custom controls / iOS sound-unlock JS in the template. The frame reserves 16:9 in CSS (no layout shift); browsers ignore `loading="lazy"` on video, `preload` is the lever. **Custom player:** the element carries `data-upsell-video` (+ your `id`) — set `controls: false`, add the player CSS/JS to the page `styles:`/`scripts:` (Plyr 3.7.8 on cdn.jsdelivr.net verified) and your own small `js/` file that targets `[data-upsell-video]`; the partial stays generic. its own include, always under the heading (the fluff upsell-4/5 placement), independent of `upsell_layout.media`. NEXT-hosted media → `cdn.cachebucket.com`.
- **`pricing_mode`** lives in `upsell/offer-prices.html`: `discounted` (default; Retail struck | Offer + % OFF) · `compare_at` · `full_price` · `unit_total` · `unit_only`. The partial default is `full_price` (one row) per the shared commerce contract `template-brand-contract.shared-commerce.v0` `pricing_surfaces.upsell.default_mode`, so a campaign that says nothing gets the QA-safe single row; every demo page opts into `discounted` explicitly. `bundle.<sel>.unitPrice` is not a reliable remote path — prefer `discounted` on bundle offers. `retail_shipping` / `offer_shipping` `""` hide those lines. When `upsell_offer.heading_prices: true` the rows are skipped (the heading strip already shows the price) unless `price_rows: true`.
- **Copy keys are HTML strings**: `upsell_hero.*`, `upsell_offer.title/pretitle/cta_note`, body section titles — write `data-next-display` spans in frontmatter (LiquidJS does not escape output). Page files then contain no SDK attributes, which is what `lint:sdk` source mode wants.
- **MV**: `upsell_offer.type: mv` (the three MV families' `upsell-mv.html`) — `upsell/offer-selector.html` renders the hidden configurable cards + slot `<template>` (with `slot_personalization`), `upsell/offer-controls.html` the qty pills, `order_personalization` field and `#bundle-slots-stage`; `upsells-mv.js` only styles the SDK-injected slot selects now (the qty toggle moved to the shared `upsells.js` — load both). Variant swatches are page front matter (`upsell_offer.swatches`, #262): attribute code → package ID → `{ image }` or `{ hex }` (hex on `color` only); `offer-selector.html` writes them to `#upsell-swatches-config` and `upsells-mv.js` resolves each package's value name through `getCampaignData()`, so no colour names or `window` globals live in JS, text is the default, and an unknown code or package ID logs a console warning. The same contract drives the MV checkout since #286: `checkout_step.swatches` (single-step checkouts) / `select_step.swatches` (two-step select page) → `mv-swatches-config.html` → `#mv-swatches-config`; the reader is one file, `mv-variant-swatches.js` (canonical in `_shared/mv/`, generated into the three MV families only), loaded before `upsells-mv.js` / `checkout-*-mv-full.js`. The checkout scripts' built-in colour table and `window.BUNDLE_SLOT_COLOR_STYLES` are gone. `upsells-mv.js` and the checkout dropdown builders start from `window.nextReady`, not `next:initialized` (#272: the event can fire before the file loads). Browser-verified 2026-09-25 on apollo-mv-single-step: slots 1 → 3 on the qty pill, per-slot property inputs cloned, one SDK offer.
- **MV, several products in one picker (#288)**: `upsell_offer.products[]` on a `type: mv` page → `upsell/offer-context.html` sets `multi_product` and uses the products as the tiers, `upsell/offer-tier.html` gives each its own `t_package_id` at quantity 1, `upsell/offer-selector.html` renders one configurable card per product + `#upsell-products-config`, and `upsell/offer-controls.html` drops the quantity pills and the `#` column (`.os-card__upsell-grid.cc-one-col`). `upsells-mv.js` clicks the product's SDK card and then moves the slot to the wanted variant **one attribute at a time**, each step through a package that exists: SDK 0.5 acts only on the attribute whose select fired `change` (0.4 re-read every select), so setting two selects and firing one event leaves the page showing a variant the SDK does not hold. Menu text is redrawn from the SDK's selects on every render for the same reason. The `combined_attribute` menu (default `color`) lists every product's values, which must be unique across products; `carry_attribute` keeps e.g. the size across products. One unit only; heading and media do not follow the chosen product. Menus are keyboard-operable (arrows, Enter/Space, Escape) on every MV upsell. Order-verified 2026-12-14 on SDK 0.5.2 in all three MV families (both products of a two-product test campaign).
- Core CSS for all of this is the appended `Composable upsell partials` block in `next-core.css` (tier-card grid promoted from the old page-level `<style>`, `.cc-plain`, `.cc-media-left`, `.upsell-video*`, `.upsell-guarantee*`, `.upsell-header--card` / `.upsell-header-card*`, `.upsell-review*`, `.announcement.cc-danger/-success/-dark/-light`, `.upsell-header-bar--logo`, `.upsell-closing*`). Synced to all eight families.

### Upsell frontmatter reference (apollo composable set)

Every key the `_includes/upsell/*` partials read. Copy keys accept HTML and the `upsell/copy.html` tokens `{package_name} {price} {compare_price} {discount} {price_1x} {discount_1x} {discount_max} {first_name}`.

| Key | Values / sub-keys |
|---|---|
| `announcement_text`, `announcement_variant` | string (HTML); `primary` (default) · `danger` · `success` · `dark` · `light` |
| `header_bar` | `steps` (default) · `logo` (include arg `variant=` overrides; `logo=` asset path) |
| `upsell_hero` | `variant` band (default) · card · plain; `title`, `offer`, `suboffer` (band); `title`, `heading`, `text` (card, embeds `countdown_timer`); `title`, `text` (plain); `narrow` |
| `countdown_timer` | `text`, `highlight`, `duration` (seconds, SDK timer) or `start` ("MM:SS", legacy), `persistence_id` |
| `upsell_offer` | `type` tier-cards · tier-pills · stepper · single · mv; `package_id`; `selector_id`, `display_selector_id`, `display_bundle_id`; `voucher` (single); `bundle_id`, `items_json`, `vouchers_json`, `default_quantity`, `min_quantity`, `max_quantity` (stepper); `tier_count` (generated tiers); `variant_labels` (mv); `swatches` (mv: `<attribute code>: { <package id>: { image } | { hex } }`, hex on `color` only, absent = text); `products[]` (mv, several products in one picker: `{ id, label, package_id, selected, vouchers_json }`; absent = one product) + `combined_attribute` (default `color`), `carry_attribute`; `pricing_mode` full_price (default, one row — shared contract) · discounted · compare_at · unit_total · unit_only; `price_rows` (force rows when `heading_prices`); `cta_animation` pulse (default) · none; copy: `pretitle`, `title`, `show_rating`, `rating_text`, `heading_prices`, `quantity_label`, `retail_label`, `price_label`, `unit_label`, `total_label`, `retail_shipping`, `offer_shipping`, `urgency_text`, `accept_text`, `accept_show_price`, `cta_note`, `social_proof`, `details_hint`, `ships_info_text` (legacy), `decline_text`, `closing_title`, `image`, `image_alt`, `image_display` (e.g. `package.image` — SDK swaps in the live package image for `media: image`) |
| `upsell_bundle_tiers[]` / `upsell_mv_tiers[]` | optional — generated from `package_id` when absent; `id`, `items_json`, `vouchers_json`, `label`, `hint`, `button_value`, `selected` / `id`, `quantity`, `vouchers_json`, `selected` |
| `upsell_layout` | `style` card (default) · box; `boxed`; `media` carousel · image · grid · video · none; `media_position` right · left; `media_align` center · top · sticky; `media_width` narrow · medium · wide (box); `show_bullets`, `show_ships_info`, `show_payment_logos`, `show_decline` (box), `decline_position` below · column (card) |
| `offer_bullets[]` | strings or `{ text }` (demo bullets when absent) |
| `swiper_slides[]`, `swiper_thumbs[]`, `swiper_aspect`, `swiper_thumb_aspect`, `swiper_fit`, `swiper_thumbs_per_view` | carousel media: `{ src, alt }` lists; `16-9` · `3-2` · `4-3`; `contain` · `cover`; thumbs per row (default 6) |
| `media_images[]` | `{ src, alt }` for `media: grid` |
| `media_video` | same contract as `upsell_video`, for `media: video` |
| `upsell_video` | `src`, `poster`, `title`, `autoplay` (default true → muted), `loop`, `controls`, `preload`, `id` — element carries `data-upsell-video` for a custom player |
| `ships_info` | `icon`, `flag` ("" = none), `text` (`{flag}` token) |
| `payment_flags` | per-method / per-brand override only: `show_<code>` true/false for methods (`paypal`, `apple_pay`, `google_pay`, `klarna`, `affirm`, `link`, `shop_pay`, `twint`, `bancontact`, `ideal`, `sepa_debit`) and card brands as `show_<brand>` with the platform codes (`show_visa`, `show_mastercard`, `show_american_express`, `show_discover` default on; `show_diners_club`, `show_jcb`, `show_maestro`, `show_dankort` opt-in), `secure_text`, `style: flat`; otherwise logos resolve from the campaign's payment methods |
| `upsell_guarantees[]` | `variant` stacked · row; `icon` lock · shield; `image`; `title`; `text` |
| `upsell_body[]` | `type` reviews (`rating_text`, `title`, `items[] { title, body, author, avatar, verified }`) · features (`title`, `text`, `items[] { title, text }`) · comparison (`title`, `text`, `recommended_label`, `with { title, subtitle, items[] }`, `without {…}`) · steps (`title`, `text`, `steps[] { title, text }`) |
| `closing_cta` | `variant` cta (default) · card; `title`, `note`, `image`, `background` surface · tint · none, `show_guarantees` |
| `slot_personalization`, `order_personalization` | mv only — see Line-item properties |

**`countdown-timer.html`** (all eight commerce families) — slim urgency bar, **not** the `<promo-timer>` web component the non-apollo checkouts still use. Two modes from `countdown_timer` data: `duration` (seconds) → SDK `data-next-timer`, persisted per `persistence_id` (upsell pages); `start` (`"MM:SS"`) → legacy `[data-next-element="timer"]` driven by `checkout.js` (checkout). Renders nothing when absent. CSS classes are `.countdown-timer*` in core.

Apollo checkout `styles:` is typically Swiper CDN only. `checkout-apollo.js` handles reveal + reviews slider; `checkout-apollo-mv-full.js` adds MV slot dropdown behavior + bump personalization guard + reveal.

## Each src/[slug]/ Structure
```
[slug]/
├── _layouts/
│   └── base.html               ← layout shell with Liquid variables
├── _includes/                  ← shared head/meta partials pulled into all 3 base layouts:
│   ├── meta-social.html        ←   OG / Twitter Card tags
│   ├── analytics-head.html     ←   GTM + Meta Pixel loaders (head)
│   └── analytics-body.html     ←   GTM + Meta Pixel <noscript> fallbacks (top of body)
├── assets/
│   ├── css/
│   │   └── next-core.css       ← core styles (loaded directly in base.html)
│   ├── js/
│   │   └── [only needed JS]    ← trimmed per template (see JS map below)
│   ├── images/
│   └── config.js               ← SDK config with placeholder apiKey
└── [page].html                 ← pages with YAML frontmatter
```

### NEXT-hosted assets — use `cdn.cachebucket.com`
Files uploaded to the NEXT platform (Files / media uploads) are served from **two interchangeable hosts**: `cdn.29next.store` (primary) and `cdn.cachebucket.com` (alternative, same path). On campaign pages **always reference `cdn.cachebucket.com`** — campaigns are frequent DMCA-takedown targets by competitors, and the alternative host keeps those complaints off the primary domain. Swapping the host is a straight find/replace (`https://cdn.29next.store/` → `https://cdn.cachebucket.com/`); no path changes. The `src/landing/` demo video URLs already use it. Local assets under `assets/` are unaffected — those go through `campaign_asset`.

---

## base.html Pattern
- `next-core.css` loaded **directly in base.html** — always needed, not in page frontmatter
- Per-page CSS/JS injected via frontmatter `styles:` / `scripts:` loops using `campaign_asset`
- Optional **GTM / Meta Pixel** in reference templates: injected from `campaign.gtm_id` / `campaign.fb_pixel_id` when Liquid `environment != "development"` **and** the value is **present and non-empty** (hardened guard `{% if campaign.gtm_id and campaign.gtm_id != "" %}` / `{% if campaign.fb_pixel_id and campaign.fb_pixel_id != "" %}` — absent OR empty = off). Use **`""`** (or omit the key) in `campaigns.json` to disable layout injection; **placeholders like `GTM-XXXXXXX` still load snippets** on non-dev builds (not “off”). Do **not** use bare `{% if campaign.gtm_id %}` — Liquid can treat `""` as truthy. The snippets themselves live in shared partials (see next bullet), not inline in each layout.
- **Analytics partials — shared across all three layouts (DRY) + generated across families:** the GTM + Meta Pixel + Route C vendor snippets live in two per-template partials, `_includes/analytics-head.html` (head loaders) and `_includes/analytics-body.html` (`<noscript>` fallbacks), pulled into `base.html`, `base-presell.html`, and `base-landing.html` via `{% campaign_include %}` — same pattern as `meta-social.html`, so the three layouts never drift. The partials (and the forwarder core + adapters) are **generated from the canonical `_shared/analytics/` source** by `scripts/sync-shared.mjs` (see the `_shared/analytics/` section above), so all families stay identical without hand-copying. Both partials keep the `{% unless environment == "development" %}` gate and the hardened `{% if campaign.<id> and campaign.<id> != "" %}` per-vendor guards (absent OR empty id = off); `src/landing/` is excluded. When adding a channel, edit `_shared/analytics/` and run `npm run sync:shared` — not the per-family copies.
- **Social share meta + resource hints — shared across all three layouts:** social Open Graph / Twitter Card tags live in a single per-template partial, `_includes/meta-social.html`, pulled into `base.html`, `base-presell.html`, and `base-landing.html` via `{% campaign_include 'meta-social.html' %}` so the three never drift. `og:title`/`twitter:title` use the page `title`; description falls back frontmatter `og_description` → `campaign.description`; image falls back frontmatter `og_image` → `campaign.og_image` (default `""` → image tags omitted, same `!= ""` guard pattern as analytics — render **always**, not gated on `environment`). Landing/presell are the pages actually shared, so they get the tags too — previously only `base.html` had a bare `og:title`/`twitter:title`. The same three layouts also carry a uniform **resource-hints** block: `preconnect` to `cdn.jsdelivr.net` (SDK loader + Swiper, loaded immediately) plus `dns-prefetch` for `campaigns.apps.29next.com` and the countries worker (hit by the SDK at runtime). (`src/landing/` is excluded from both — its SDK/config are commented-out examples, so it loads none of these hosts.)
- **Meta Pixel — layout bootstraps, SDK tracks (issue #79):** the GTM + Meta Pixel blocks (in the partials above) are loaded by every layout that loads `config.js` — `base.html` (checkout/upsell/receipt) **and** `base-landing.html` / `base-presell.html` (landing/presell), since all three load `config.js` with the SDK adapters. The Meta Pixel block loads `fbevents.js`, calls `fbq('init', …)`, and keeps the `<noscript>` PageView fallback only. It does **not** call `fbq('track', 'PageView')` — the SDK's Facebook adapter sends PageView (and ecommerce events) on init via `dl_user_data` when `analytics.providers.facebook.enabled` is `true`, and does not dedupe PageView, so a manual layout call double-fires. Add the manual `fbq('track', 'PageView')` back only for a campaign that disables the SDK Facebook provider. **Meta extras (`meta.adapter.js`):** whenever `fb_pixel_id` is set, the partial also exposes `window.__metaPixelId` / `window.__metaAdvancedMatching`; the forwarder core + `meta.adapter.js` load only when `meta_advanced_matching_enabled` is also set (the flag is in the `_analytics_on` capture, behind the pixel id). The adapter sends no events. With `meta_advanced_matching_enabled: "true"` (default `""` = off, PII) it collects email/phone/name on field entry and does one `fbq('init', id, userData)` per page at the first Meta event (`dl_begin_checkout` / `dl_add_payment_info` / `dl_purchase`) with an email or phone (first init with data wins, so it never inits on field entry), the checkout form winning over the SDK's pre-purchase `user_properties` (email + country only on 0.5.1). No `external_id` and no cookie re-sync since the 0.5.1 pin: the SDK puts `_fbp`/`_fbc` on the order itself (campaign-cart#132), and its `visitor_id__<scope>` key now holds a session id that resets after an hour idle. Meta gets no Purchase for an upsell, so `dl_upsell_purchase` is not mapped. Not gated on `accepts_marketing`. Regression test: `npm run test:meta-adapter`. GTM is unaffected — keep its layout snippet as-is. (The `src/landing/` section-library layout is the exception: its config/SDK/analytics are commented-out "production hardening" examples, not live.)
- **Landing / presell layouts (`base-landing.html`, `base-presell.html`) — favicon + nav targets.** Both layouts carry the same favicon + webclip links as `base.html`. They load the Tailwind Play CDN, which suits these demo pages; compile Tailwind for production in your own project (`docs/pre-checkout-pages.md`). In-page nav targets: `nav-1`'s `#benefits` / `#ingredients` / `#reviews` links land on the sections via `benefits_2_section_id` / `ingredients_3_section_id` / `reviews_3_section_id` frontmatter (optional `id` on each partial's `<section>`, hardened guard: absent or `""` = no id).
- Liquid conditionals for optional metatags:
  - `{% if next_url %}` → checkout pages only
  - `{% if next_url %}` / `{% if decline_url %}` → upsell pages only
- **Shop checkout top bar (`checkout-header--lg`):** `{% campaign_include 'checkout-header.html' %}` (section **`checkout-header checkout-header--lg`**) inside **`main-wrapper`**. **`shop-single-step`:** enabled on **`checkout.html`** with **`checkout--shop`** on **`page-wrapper`** and **`hide`** on the duplicate **`.checkout-header__brand`** in the main column. **`shop-three-step`:** default **`page-wrapper`** is **`checkout--shop checkout--shop-column-logo`** (include **commented out**; **`checkout--shop-column-logo`** restores full main-column **`padding: 1.25rem`** where **`checkout--shop`** alone uses zero top padding for the top bar). For top bar like single-step: uncomment include, remove **`checkout--shop-column-logo`**, add **`hide`** on the column brand. **`next-core.css`** in each template defines **`.checkout--shop`** / **`.checkout--shop-column-logo`** and **`.checkout-header--lg`** border tweaks.

## Page Frontmatter Fields
```yaml
---
title: "Page Title"
page_layout: base.html               # optional — defaults to base.html; use named layouts (e.g. base-landing.html) when multiple layout stacks coexist in one slug
page_type: product | checkout | upsell | receipt
next_url: up01.html          # checkout pages only
next_step: shipping.html     # multi-page checkout only: on select / step pages, the form's data-next-checkout-step / the select link href; next_url stays the post-order destination
next_url: up02.html        # upsell pages only
decline_url: receipt.html    # upsell pages only
styles:
  - https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css   # Apollo/MV: often only CDN; checkout UI CSS is in next-core.css
  - css/exit-intent-popup.css                                     # optional route-specific CSS example
scripts:
  - js/checkout.js
---
```

## Liquid Filters Used in Templates
- `{{ 'images/logo.png' | campaign_asset }}` — resolves to campaign-relative asset path
- `{{ 'css/checkout.css' | campaign_asset }}` — same for CSS
- `{{ 'js/checkout.js' | campaign_asset }}` — same for JS
- `{{ next_url | campaign_link }}` — clean URL (removes .html, adds trailing slash, prepends slug)
- `{{ campaign.name }}` — from campaigns.json
- `{{ campaign.sdk_version }}` — from campaigns.json
- `{{ campaign.store_phone }}` / `{{ campaign.store_phone_tel }}`
- `{{ campaign.store_terms }}` / `{{ campaign.store_privacy }}` / `{{ campaign.store_contact }}` / `{{ campaign.store_returns }}` / `{{ campaign.store_shipping }}`
- `{{ campaign.gtm_id }}` / `{{ campaign.fb_pixel_id }}` — optional; used by reference `base.html` for layout-injected tags

## campaign_include Tag
- Always resolves relative to the **campaign's own `_includes/` folder** — never a shared/global path
- Syntax: `{% campaign_include 'filename.html' %}` or with args: `{% campaign_include 'filename.html' arg=value %}`
- Args become variables inside the partial (e.g. `show_paypal=true` → `{{ show_paypal }}` / `{% if show_paypal %}`)
- Multiple args: `{% campaign_include 'payment-methods.html' show_paypal=true show_klarna=true %}`
- Use args to make partials configurable with safe defaults (e.g. optional payment methods off by default)

---

## Key SDK Data Attributes

| Attribute | Purpose |
|-----------|---------|
| `data-next-checkout="form"` | Marks the checkout form |
| `data-next-checkout-field="email"` | Binds input to a field |
| `data-next-checkout-step="..."` | Multi-step navigation (value is `campaign_link` URL) |
| `data-next-display="cart.total"` | Renders a dynamic value |
| `data-next-show="cart.hasDiscounts"` | Conditional visibility (0.4.x cart / receipt; prefer over legacy `cart.hasSavings`) |
| `data-next-display="cart.originalPrice"` | **Unsupported** on `cart.*` in current `CartDisplayEnhancer` (unresolved path / no DOM update). For crossed pricing with `cart.total`, use `data-next-display="cart.subtotal"` with `data-next-show="cart.hasDiscounts"` — on **separate** elements (show on the wrapper, display on an inner `<span>`). Both on one element renders `$0.00` once shown: the display enhancer skips hidden elements and never re-runs on unhide (SDK ≥0.4.31, [campaign-cart#100](https://github.com/NextCommerceCo/campaign-cart/issues/100); templates fixed in PR #179). |
| `data-next-hide="cart.isEmpty"` | Inverse conditional (checkout/upsell only — never on receipt pages, see below) |
| `data-next-show="order.hasItems"` | **Receipt gating.** Receipt surfaces must bind to `order.*` (`order.hasItems`, `order.hasDiscounts`, `order.subtotal`, `order.total`), never `cart.*`: SDK ≥0.4.17 clears cart/coupon session state before the post-checkout redirect, so `cart.isEmpty` is always true on the receipt and a cart-gated wrapper hides the populated `data-next-order-items` list. `order.hasItems`/`order.isEmpty` are source-verified in `ConditionalDisplayEnhancer` of the pinned SDK (v0.4.30) even though the typedoc attribute index doesn't enumerate condition paths. The order-item-list enhancer is self-contained (its own `order-loading`/`order-has-items`/`order-empty`/`order-error` classes + `data-empty-template`) — no wrapper is load-bearing for it. |
| `data-next-cart-summary` + `data-summary-lines` | Cart summary v2 (0.4.x); replaces legacy `data-next-cart-items`. Inside its `<template>` use summary tokens (`{subtotal}` `{total}` `{discounts}` `{totalDiscountPercentage}` …), never a nested `data-next-display` — the template is re-rendered as HTML so nested enhancer nodes stay empty on first paint (SDK 0.4.41; the savings badge is `{totalDiscountPercentage} OFF` since the 0.4.41 bump) |
| `data-next-timer` + `data-duration="<seconds>"` | **SDK-native countdown** (`TimerEnhancer`, source-verified v0.4.38). Optional `data-persistence-id` (default `default-timer`; start time persists in `localStorage` so a reload does not restart it — give each offer its own id) and `data-format` (default `mm:ss`). Inner `[data-next-timer-display]` receives the formatted time; `[data-next-timer-expired][data-persistence-id=…]` anywhere on the page is revealed at zero. No page JS needed. Used by `countdown-timer.html` in `duration` mode; distinct from the legacy `data-next-element="timer"` handler in `checkout.js`. |
| `data-next-bump` | Order bump toggle |
| `data-next-express-checkout="container"` | Express checkout (PayPal/Apple/Google Pay) |
| `data-next-coupon="input"` | Coupon input component |
| `data-next-quantity="increase/decrease"` | Quantity controls |
| `data-next-package-sync` | Order-bump quantity sync, matched by **packageId** (sums across a comma-separated id list). Correct for single-package products. |
| `data-next-product-sync="<product_id>"` | Order-bump quantity sync, matched by **`product_id`** (SDK 0.4.25+). Covers every variant of a configurable/MV product with one id — the correct attribute for MV bumps. |
| `data-next-property="<key>"` | **Line-item properties.** On an `<input>`/`<textarea>`/`<select>` **inside a bundle slot** (or on/inside a PackageToggle card — SDK 0.4.27+) — binds the field as a named property on that slot/toggle's cart line (e.g. `back_text`). Captured on `input`, cart syncs on `blur`. **Renamed in SDK 0.4.27** from `data-next-property-key` (introduced 0.4.26). |
| `data-next-default-property="<key>"` | **Line-item properties.** On an input **outside** the bundle — applies one value to **every** line item (e.g. `gift_message`). A per-slot `data-next-property` value overrides the default for that slot. **Renamed in SDK 0.4.27** from `data-next-default-property-key`. |
| `data-next-exclude-property="<keys>"` | **Property exclusion (SDK 0.4.27+).** Stops named properties being sent to the API for that line item without removing the input. `"team"` (one key), `"team, number"` (multiple), or `"*"` (all). Set on a PackageToggle card / state container, or in a BundleSelector item's `data-next-packages` JSON. |
| `data-next-property-container="#sel"` (on an `AddToCart` button) | **Line-item properties.** Collects `data-next-property` inputs inside the referenced CSS container into the properties of the **single** line that click adds (one packageId/click). Page-wide `data-next-default-property` also applies (container keys override). Live-syncs that line via `setItemProperties(packageId)`. Undocumented in the AddToCart guide; lives in `AddToCartEnhancer`. |
| `data-next-item-properties` + `<template>` | **Cart-summary property rows (SDK 0.4.26+).** Container with a `<template>` child inside a summary line; renders a row per property via `{property.key}` / `{property.value}` tokens. Gets `next-summary-empty` / `next-summary-has-items` classes for CSS show/hide. **Not renamed in 0.4.27.** |

### Line-item properties — personalization (SDK 0.4.26+, issue #47 / PR #56)
SDK 0.4.26 ("Unique Line Items by Properties") lets a customer attach custom text to a product (monogram, jersey name, gift message). The **same `package_id` with different properties stays as separate cart/order lines** instead of merging by quantity. Properties forward through the full order lifecycle — `/calculate`, create-cart (ProspectCartEnhancer), create-order, express checkout, test orders — with no extra config.

**SDK 0.4.27 changes (templates now pin 0.5.3):** the binding attributes were **renamed** — `data-next-property-key` → `data-next-property`, `data-next-default-property-key` → `data-next-default-property` (breaking; `data-next-item-properties` and `data-next-property-container` are unchanged). 0.4.27 also (a) **sends properties on post-purchase upsells** — the upsell-accept caveat below no longer applies; (b) adds **PackageToggle property support** so toggle cards collect properties exactly like bundle slots (incl. on upsell pages); and (c) adds **`data-next-exclude-property`** (`"team"` / `"team, number"` / `"*"`) to suppress specific keys from the API payload without removing the input.

**Shipped reference examples (`apollo-mv-single-step` and `olympus-mv-single-step`, enabled by default on each):**
- **Bump line-item property (PackageToggle)** — shared `bump-check03.html` renders an unsynced product-card bump with an optional `data-next-property` input inside the toggle card (`order_bump.check03.personalization` → `bump_custom_text` on the demo checkout). The partial is available in every checkout template family; **`apollo-mv-single-step`** and **`olympus-mv-single-step`** wire it by default. Source-verified: `PackageToggleEnhancer` calls `attachPropertyListeners(el, card.properties)` and `addToCart`/`updateCartItemProperties` apply `applyPropertyExclusion(mergeWithDefaults(card.properties), …)`.
- **Bump excludes the order-wide default** — `checkout.html` renders the shared checkout field (`order_personalization` → `custom_text`, applies to every line) and sets `order_bump.check03.exclude_property: "custom_text"`, so the shared custom text lands on product lines but **not** the add-on bump line (`excludeProperties` read from the card el / state container at `PackageToggleEnhancer.ts`).
- **Upsell line-item property** — `upsell/offer-selector.html` (the MV upsell's slot `<template>`) renders a per-slot `data-next-property` field inside the MV upsell slot template via the shared `slot_personalization` contract (same frontmatter name as the MV checkout selector); `UpsellEnhancer` merges those `bundleItem.properties` onto each accepted upsell line (`{ ...defaultProperties, ...bundleItem.properties }`). The one-value-for-all `order_personalization` default remains supported and is the right fit for single non-slot upsells or one shared message across every accepted upsell line; it is disabled on the MV upsell demo because the demo uses per-slot fields. The offer partial renders the `order_personalization` field (a full-width `grid-full` wrapper) **above** the variant slot stage, mirroring the MV checkout layout. **Key-collision caveat (browser-verified 2026-06-24):** because the accept merge is `{ ...default, ...slot }`, a per-item `data-next-property` value **overrides** a page `data-next-default-property` value on the **same key**. So when both fields run together they MUST use **distinct** `property_key`s — the demo keys the (disabled) `order_personalization` example `gift_message` to stay clear of the per-slot `upsell_message`; using one key for both drops the shared value from every line that has a per-slot value. (An empty per-slot input does not write the key, so it won't clobber the default.)
- Because the whole bump card is the PackageToggle click target, `checkout-apollo-mv-full.js` / `checkout-olympus-mv-full.js` add `guardBumpPersonalization()` — it stops click/keydown inside `.bump__personalization` from toggling the bump (browser-verified: a field click does not reach the card; a title click does). The `bump-check03` partial is **unsynced by default** (one standalone add-on product) but supports **opt-in quantity-sync** via `order_bump.check03.package_sync` frontmatter (legacy alias: `order_bump.check03.sync_quantity`; not bare include args) (renders `data-next-package-sync`, packageId match). **`apollo`** checkout sets `sync_quantity: 1` on the selector-area check03 so the add-on scales with 1x/2x/3x; MV demos leave selector check03 unsynced. For an MV/configurable main product use `data-next-product-sync` (product_id match) instead — see the MV order-bump-sync note above.
- All four hooks are **opt-in** (frontmatter/include args, off unless set) and shipped enabled on **`apollo-mv-single-step`** and **`olympus-mv-single-step`**; `bump-check03.html` itself is shared across checkout template families for reuse.

**Model: shared default + per-slot override** — a global fallback with optional per-line flexibility. **Confirmed by engineering (2026-06-24): a customized product is expected to use a slot-style picker — that is the intended (and only) way to get per-line values.** Browser-verified behavior:
- **Default (fallback)** → `data-next-default-property` collects one value and applies it to **every** line the active bundle writes. **Works on any selector, including a plain non-MV tier-swap** (verified: a tier-swap 2x → one line carrying the default). The simple "one input, propagate everywhere" path — no slot picker needed. The `personalization-field.html` partial ships in every template but is **not wired into any page** (see point 2): it's reliable only for "same message on all units," and pairing it with slots invites the unreliable mixed pattern below.
- **Per-line customization → requires a slot-style picker** (`data-next-bundle-slots-for` + slot `<template>` with a `data-next-property` input per slot). A plain tier-swap renders **no slots**, so it can only carry the shared default. The slot structure does **not** require a variant product: a standalone product works by listing its packageId N times with `configurable:false` (verified: standalone pkg 76 ×3 → 3 personalizable lines, no variant gate).
  - **Fill every slot explicitly.** The natural slot-picker UX (each slot has its own input) is the reliable path: `[DAD, MOM, DAD]` → 2×DAD + 1×MOM (verified). Do **not** rely on "set a page default, override only some slots, leave the rest empty" for repeats of the same package — the lone override gets dropped and the cart keeps the default for all units (`setItemProperties` is packageId-keyed; it can't carve one unit out of a merged same-package line).

**Possibilities by surface (checkout ↔ upsell mirror each other):**

| Surface type | Per-line distinct (`data-next-property`) | Same value on all lines (`data-next-default-property`) |
|---|---|---|
| Standard / tier-swap selector, or bundle upsell offer (stepper / tier-pills / tier-cards) | ✗ no slots — not possible | ✓ general `order_personalization` (single non-slot upsell = the one accepted line) |
| MV / variant slot picker — MV checkout/select **or** MV upsell | ✓ per-slot `slot_personalization` | ✓ general `order_personalization` |
| Standalone product wanting per-line | ✓ only via an MV-style slot picker (list packageId ×N, `configurable:false`) | ✓ general `order_personalization` |

Wired examples live on the MV templates (`apollo-mv-*` flagship, `olympus-mv-*` classic): per-slot `slot_personalization` on `checkout.html` + single-step `upsell-mv.html`; general `order_personalization` present but disabled (keyed distinctly). Every other family ships `personalization-field.html` (general field) and the shared offer/selector partials **unwired** — opt in per the rules below. `bump-check03.html` (product-card order bump) ships in all checkout families with a togglable `data-next-property` field, demoed enabled on **`apollo-mv-single-step`** and **`olympus-mv-single-step`**. Same key-collision rule everywhere: a per-slot value overrides the general default on a shared key, so use distinct keys when running both.

**The three attributes, by scope:**
1. **Per-slot — `data-next-property` (inside bundle slots).** One property set per slot; same package + different per-slot values → separate lines. Read **only inside slot elements** (`attachPropertyListeners` queries `slotEl`). Toggle: the single `slot_personalization` frontmatter contract drives both MV checkout/select (→ `mv-configurable-selector.html` / `mv-slot-stage.html`) and MV upsell (→ `upsell/offer-selector.html`, which owns the slot `<template>`). Shipped enabled on **`apollo-mv-single-step/checkout.html`** and **`apollo-mv-single-step/upsell-mv.html`** (flagship); also on `olympus-mv-single-step` with the same contract; disabled on `olympus-mv-two-step/upsell-mv.html` and `olympus-mv-two-step/select.html` (one live reference each). To apply elsewhere, set the `slot_personalization` frontmatter object with `enabled: true` on any MV page — the shared `upsell/offer-selector.html` / `mv-configurable-selector.html` partials render the field from that same contract, so no markup copy is needed within an MV family. Non-MV / non-slot upsell offers can't render per-slot fields (no slot stage); use the all-lines `order_personalization` path there instead.
2. **All-lines default — `data-next-default-property` (any input, outside slots).** Applies one value to every line (`mergeWithDefaults` on cart swap / upsell accept). The `personalization-field.html` partial (`order_personalization` frontmatter contract) **ships in every template's `_includes/` for consistency, but is NOT wired into generic pages** — opt in with a `{% campaign_include 'personalization-field.html' order_personalization=order_personalization %}`, or render the same attribute inside an upsell offer partial. This is useful when a campaign genuinely wants one shared value across all units, and also for single non-variant / non-slot upsells where the "all lines" set is just the one accepted line. Pairing defaults with per-slot overrides is still discouraged for repeated same-package units; fill every slot explicitly when using slots.
3. **Per-button / per-package — `AddToCart` + `data-next-property-container`.** `data-next-property` inputs inside a CSS container; the AddToCart button sets `data-next-property-container="#sel"`. Keys → one properties object on the single line that click adds (page-wide defaults also apply; container wins). Live-syncs via `setItemProperties(packageId)` — keyed by package, not line. Undocumented in the AddToCart guide; lives in `AddToCartEnhancer`. For single-SKU / select-mode / bump-with-own-fields. (No template example yet.)

**Render to customer:** `[data-next-item-properties]` + `<template>` inside the cart-summary line template (`{property.key}` / `{property.value}`). Wired (inert when empty) on **all 28** cart-summary variants.

**Implementation caveats (source-verified — scope the eng "story" with these):**
- **The per-slot override needs slots to actually render.** A tier-*swap* selector (e.g. `apollo` or `olympus`) renders no slots, so `data-next-property` is never scanned there — it can only carry the shared default. Per-slot override requires the configurable-slot / slot-template selector.
- **Same-package multi-quantity explosion is variant-gated.** A configurable slot (`configurable:true` + qty>1) blocks checkout until its variant resolves (`needsVariant = slots.some(s => s.configurable && !s.variantSelected)` → `_getSelectedBundleItems` returns null; flips only on `product_variant_attribute_values` or a picked variant). So you cannot mark a plain product `configurable` just to harvest per-unit slots — it bricks checkout.
- **Configurable + qty 1 + a `bundleQuantity` stepper** → one slot, one property set × multiplier (not per-unit).
- **`setItemProperties` matches packageId only** — unreliable if multiple lines share a package with different properties.
- **Order-wide default is not auto-applied to order-bump lines** — a bump carries properties only when added/synced via its own AddToCart enhancer.
- **Post-purchase upsells now carry properties (SDK 0.4.27).** The upsell accept (`POST /orders/{ref}/upsells/` via `addUpsell`) now includes a `properties` object per line, matching the order-creation flow. (Pre-0.4.27 it sent only `package_id` + `quantity` and any property on an upsell offer was silently dropped.) The MV upsell reference wires this per slot via the shared `slot_personalization` contract.

Opt-in and additive — templates without these attributes are unaffected; `data-next-package-sync` / `data-next-product-sync` behavior unchanged.

### MV / configurable order-bump sync — use `data-next-product-sync` (SDK 0.4.25+)
A quantity-synced order bump matched by **packageId** (`data-next-package-sync`) under-counts on MV / configurable selectors: each variant (color/size) is a distinct package, and swapping a unit's variant rebuilds its cart line under the new variant's packageId (`originalPackageId: undefined`).
- **Current fix (SDK 0.4.25+, set via `order_bump.check01.product_sync` frontmatter on the `apollo-mv-single-step`, `olympus-mv-single-step`, and `olympus-mv-two-step` demo checkouts — the shared `bump-check01.html` supports both sync models):** use **`data-next-product-sync="<product_id>"`** — matched on the product's `product_id`, which every variant of the same product shares, so the SDK sums quantity across all variants with one id. Find the value in the campaign API response under `packages[].product_id` (identical for every variant of a product — verified for the demo's "T Shirt": ref_ids 1–9 and 66–74 all return `product_id` 400). Update the id when cloning to another product.
- `data-next-package-sync` still works unchanged for single-package products. Both attributes may be set on the same card — items already counted by `data-next-package-sync` are excluded from the `data-next-product-sync` pass, so there is no double-counting.
- **Prior workaround (pre-0.4.25, now retired):** hand-listing every variant ref_id in `data-next-package-sync`. Brittle — the list had to be updated whenever variants changed and broke silently if an id was missed.

### MV variant-picker reference component (`apollo-mv-single-step`, `olympus-mv-single-step`, `olympus-mv-two-step`)

These families ship a reference **variant-picker** — quantity tier cards + per-unit variant (colorway) dropdowns rendered by JS into the SDK `data-next-bundle-slots-for` stage. It is the cleaned port of the Shield build's hand-rolled picker (the highest-cost area of that build), with the three B1 fixes baked in. It's an **additive alternative** to `mv-configurable-selector.html` (SDK-injected native `<select>`s) — use it when a campaign needs custom per-variant swatch thumbnails or an offline-renderable picker. Files per template: `_includes/variant-picker.html`, `assets/js/variant-picker.js`, `assets/js/variant-picker-fixture.js`, `assets/css/variant-picker.css`, and the standalone `variant-picker.html` page.
- **One declared variant source.** `variant_picker.variants[]` frontmatter (`{ value, label, package_id, image }`) is emitted once into `#vp-config` and feeds BOTH the template dropdown swatch `src` AND the JS `value→packageId` / `value→image` maps. There is no second hand-maintained JS map to drift — this is what killed the Shield "wrong variant thumbnails" bug (swatches left as placeholder hero/compare images). Replace the demo image paths with the CampaignSpec per-variant package images.
- **Image precedence: live API `getPackageImage(packageId)` > declared template swatch.** `variant-picker.js` prefers the SDK cart-line/package image when present and falls back to the declared `variants[].image` otherwise. The declared swatch is the offline source of truth, not a throwaway placeholder.
- **Offline render path.** Slots paint on `DOMContentLoaded` from the declared images/prices — rendering does NOT wait for `next:initialized`, so the picker is never blank with no network. `variant-picker-fixture.js` stubs a mock `window.next` for fuller offline QA; it installs ONLY when (`window.NEXT_VP_FIXTURE === true` or `?vp-fixture=1`) AND the real SDK is absent, so it never shadows live (precedence: live API > fixture > template swatch). The standalone `variant-picker.html` page sets the flag so it renders fully offline for visual QA.
- **Tier coupons survive `swapCart` (SDK 0.5).** `variant-picker.js` sets the cart with `next.swapCart(items)`; on 0.5 that wipes the tier card's coupon (0.4.x kept it), so `syncTierVouchers()` re-applies the active card's `data-next-bundle-vouchers` after each swap and removes a code that belongs only to another card. No-op on 0.4.x. The file is identical in the three MV families — edit all three together.
- **Variant-group layout hook: `.os-card__variant-group.cc-row`** (added to each MV template's `next-core.css`). next-core defaults `.os-card__variant-group` to `flex-flow: column` (label stacked above the control); `.cc-row` overrides to `row nowrap` for an inline "Label: [dropdown]" row. This is the documented fix for the Shield "Lens:" label-stacking bug — a reusable hook, not a per-campaign rediscovery.

### Declarative pricing modes — Demeter (campaigns-os template-brand-contract.demeter.v0)
Demeter pricing surfaces render price rows from a `pricing_mode` partial argument — campaigns must never hide `.price-wrapper` / `.prices-text-wrapper` / `.price-display` rows with CSS (Campaigns OS browser QA blocks upsells with zero visible price rows; a `display:none` on the only row caused the recovery-relief-stack-v1 dogfood blocker).
- Modes: `full_price | discounted | compare_at | unit_total | unit_only`.
- Surfaces + partial defaults (per contract): upsell offers (`upsell/offer-prices.html` and `upsell/offer-heading.html`, reached by every offer type through the shared `upsell/offer.html` shell — the same default in ALL families, since the Demeter contract only extends the shared commerce contract) default **full_price** — exactly one visible price row adjacent to the accept control; `bump-check01.html` defaults **full_price** (one `unitPrice`/ea row — since the #194 consolidation the pricing_mode contract ships in the shared partial, so this holds in ALL families, with the legacy `show_*` bools honored only when passed without a `pricing_mode`); `editorial-tier-selector.html` defaults **discounted** (current compare-unit-total render), with per-card override via `bundles[].pricing_mode`.
- Pass the mode as an include arg (`pricing_mode='discounted'`) or via `upsell_offer.pricing_mode` / `order_bump.check01.pricing_mode` frontmatter; include arg wins. Visible-row counts on upsells: full_price/unit_only = 1, discounted/compare_at/unit_total = 2.
- Demo pages opt into `discounted` explicitly to keep the showcase visuals; legacy `show_per_unit_price`/`show_line_total_price` (bump) and `price_display_variant` (tier selector) still work when passed explicitly without `pricing_mode`.
- `bump-check01.html` also accepts legacy `show_compare_price=false` by default. Leave demo pages unset so bump previews show one sale price; pass `show_compare_price=true` only when the campaign intentionally wants the struck `originalUnitPrice`.

Inside `<template>` elements the SDK uses single-brace tokens (not Liquid):
```html
<template id="cart-item-template">
  <div data-cart-item-id="{item.id}">
    <img src="{item.image}">
    <div>{item.name}</div>
    <div>{item.quantity} × {item.unitPrice}</div>
  </div>
</template>
```

---

## JS Files Per Template

### 0.4.x

| Template | JS Files |
|----------|----------|
| demeter | checkout.js, checkout-demeter.js, upsells.js, payment-logos.js, promo-timer.js |
| olympus | checkout.js, checkout-olympus.js, upsells.js, payment-logos.js, promo-timer.js |
| apollo | checkout.js, checkout-apollo.js, upsells.js, payment-logos.js |
| apollo-mv-single-step | checkout.js, checkout-apollo-mv-full.js, mv-variant-swatches.js, upsells-mv.js, upsells.js, payment-logos.js, variant-picker.js, variant-picker-fixture.js |
| olympus-mv-single-step | checkout.js, checkout-olympus-mv-full.js, mv-variant-swatches.js, upsells-mv.js, upsells.js, payment-logos.js, promo-timer.js, variant-picker.js, variant-picker-fixture.js |
| olympus-mv-two-step | checkout.js, checkout-olympus-mv-full.js, checkout-olympus-mv-selection.js, mv-variant-swatches.js, upsells-mv.js, upsells.js, payment-logos.js, promo-timer.js, variant-picker.js, variant-picker-fixture.js |
| shop-single-step | checkout.js, upsells.js, payment-logos.js, promo-timer.js |
| shop-three-step | checkout.js, checkout-shop-three-billing.js, checkout-shop-three-shipping.js, upsells.js, payment-logos.js, promo-timer.js |

The 0.3.x archive is out of scope for this repository.

---

## .gitignore
- Removed blanket `package.json` / `package-lock.json` ignores (needed for both folder package.json files to be tracked)
- Added `_site/` (build output)
- `node_modules/` remains ignored globally
- Experimental scratch folders excluded via `.git/info/exclude` (local-only, not committed)

---

## Docs in this repo
- `CLAUDE.md` (this file) — AI context for working **on** this starter repo (structure, conventions, preview URLs).
- `README.md` — public onboarding: clone workflow, template inventory with live preview links, npm scripts, SDK links.
- `docs/campaign-page-kit-template-context.md` — the **copyable** AI rules file for developers working **in** their own campaign-kit projects (copy into project root or `.cursor/rules/` per tool).
- `docs/commerce-surface-catalog.md` / `.json` — routing catalog for mapping designed HTML to template-family commerce surfaces. Keep matching cheap and confidence-gated; ask the user when family selection is ambiguous.
- `docs/pre-checkout-pages.md` — implementation guidance for landing/presell pages (Tailwind build flow, same-slug presell setup, CTA/linking conventions).

## SDK customization rules file (`docs/campaign-page-kit-template-context.md`)
`docs/campaign-page-kit-template-context.md` is the copyable AI context file for developers working in their own campaign-kit projects. Covers:
- Project structure, campaigns.json schema, page frontmatter
- Liquid filters (`campaign_asset`, `campaign_link`, `campaign_include`) and common variables
- `base.html` pattern and SDK meta tag wiring
- Full `config.js` structure (matches real template file)
- All SDK data attributes with real examples (checkout form, selectors, bump, upsell, display, etc.)
- Task checklists: configuring config.js, setting up a new campaign, adding a bump, adding a upsell step, debugging
- 12 hard rules

Design decisions:
- **Checklists over how-to recipes** — checklists are AI-useful; prose how-tos are not worth the file bloat
- **`docs/recipes/` was created then deleted** — content absorbed into checklists in the main rules file
- **Analytics docs not included** — main SDK docs URL is sufficient; AI fetches specific pages when needed
- **Auto-delivery shipped in CPK 0.2.0**: `campaign-init --ai-context claude|codex|cursor|copilot` now installs this doc verbatim into developer projects (with a sentinel header, overwritten on re-run unless `--keep-ai-context`). This file is the upstream source — keeping it correct now directly shapes downstream AI context.

README has an "AI development rules" section pointing developers to copy `docs/campaign-page-kit-template-context.md` into their project.
## Issue tracking

Work in this repo is tracked with GitHub Issues and coordinated on the
org-level **[Operations](https://github.com/orgs/NextCommerceCo/projects/10)**
Kanban board (Todo / In Progress / Done). New issues are added to the board
automatically by the `add-to-project` workflow.

Before starting work on an issue: check it is not assigned to someone else,
assign yourself (`gh issue edit <n> --add-assignee @me`), and move the card to
In Progress. Open PRs with `Closes #<n>`; when the issue closes on merge, the
board's built-in "Item closed" automation moves the card to Done. Contributors
have a `/next-board` skill that wraps these board operations.
