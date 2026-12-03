# Campaign Cart Starter Templates

Starter templates for building headless campaign funnels using **[next-campaign-page-kit](https://github.com/NextCommerceCo/next-campaign-page-kit)** and the [Campaign Cart SDK](https://cart-sdk.nextcommerce.com/latest/) by NextCommerce.


## Getting started

> [!IMPORTANT]
> **Prerequisite:** You need a [Next Commerce](https://www.nextcommerce.com/) store with a campaign already set up in the Campaigns App. The init flow will prompt for your **Campaigns App API key**, which you'll find in your store's Campaigns App. See the [Campaigns App guide](https://developers.nextcommerce.com/docs/campaigns/#getting-started) for how to create one.

Three commands in a fresh directory:

```bash
mkdir my-campaigns && cd my-campaigns
npm init -y
npm install next-campaign-page-kit
npx campaign-init
```

`campaign-init` walks you through the rest:

1. Shows a picker of available starter templates (fetched from this repo)
2. Asks for your **campaign name** (display) and **slug** (URL path, e.g. `/my-campaign/`)
3. Downloads only the chosen template's `src/<slug>/` files into your project
4. Adds the matching entry to your `_data/campaigns.json` under your slug
5. Optionally writes your [Campaigns App API key](https://developers.nextcommerce.com/docs/campaigns) to `assets/config.js`

Then start developing:

```bash
npm run dev
```

`npm run dev` opens your campaign's presell page in the browser and hot-reloads as you edit. Pick which campaign to preview from the interactive picker (if you have more than one).

That's it, you've got your first campaign up and running on your local machine ready to customize. 

> [!TIP]
> Skip the API key during init? Run `npm run config` later to set it.

---

## Available templates

### Current — SDK 0.4.x

Each checkout template includes presell + landing pages, all upsell variants, and a receipt — copy the whole folder to get the full funnel.

**Checkouts**

| Template | Description | Preview |
|----------|-------------|---------|
| `apollo` | Single-step checkout | [preview](https://nextcommerce-campaign-templates.netlify.app/apollo/checkout/) |
| `apollo-mv-single-step` | Single-step · multi-variant with Apollo layout | [preview](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/checkout/) |
| `demeter` | Single-step checkout | [preview](https://nextcommerce-campaign-templates.netlify.app/demeter/checkout/) |
| `olympus` | Single-step checkout | [preview](https://nextcommerce-campaign-templates.netlify.app/olympus/checkout/) |
| `olympus-mv-single-step` | Single-step · multi-variant | [preview](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-single-step/checkout/) |
| `olympus-mv-two-step` | Two-step · variant select then checkout | [preview](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/select/) |
| `shop-single-step` | Shop-style single-step | [preview](https://nextcommerce-campaign-templates.netlify.app/shop-single-step/checkout/?forcePackageId=1:1) |
| `shop-three-step` | Shop-style three-step (info → shipping → billing) | [preview](https://nextcommerce-campaign-templates.netlify.app/shop-three-step/information/?forcePackageId=1:1) |

> **MV variant-picker (alternative selector).** `apollo-mv-single-step`, `olympus-mv-single-step`, and `olympus-mv-two-step` also ship a reference **variant-picker** — quantity tier cards + per-unit variant (colorway) dropdowns with custom per-variant swatch thumbnails and an offline render fixture, an additive alternative to the default `mv-configurable-selector`. Preview: [apollo single-step](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/variant-picker/) · [olympus single-step](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-single-step/variant-picker/) · [two-step](https://nextcommerce-campaign-templates.netlify.app/olympus-mv-two-step/variant-picker/).

**Upsells**

| Variant | Description | Preview |
|---------|-------------|---------|
| `upsell-bundle-stepper` | Quantity stepper with tier pricing | [preview](https://nextcommerce-campaign-templates.netlify.app/apollo/upsell-bundle-stepper/) |
| `upsell-bundle-tier-pills` | Pill-style tier selector | [preview](https://nextcommerce-campaign-templates.netlify.app/apollo/upsell-bundle-tier-pills/) |
| `upsell-bundle-tier-cards` | Card-style tier selector | [preview](https://nextcommerce-campaign-templates.netlify.app/apollo/upsell-bundle-tier-cards/) |
| `upsell-single` | Single-offer add-on, one package at a fixed price (accept or skip, no tiers); demo is a protection plan | [preview](https://nextcommerce-campaign-templates.netlify.app/apollo/upsell-single/) |
| `upsell-vsl` | Long-form VSL upsell: danger announcement bar, logo header, offer card + countdown, video under the heading, guarantees, reviews, closing CTA — same partials as the pages above, different frontmatter | [preview](https://nextcommerce-campaign-templates.netlify.app/apollo/upsell-vsl/) |
| `upsell-mv` | Multi-variant upsell | [preview](https://nextcommerce-campaign-templates.netlify.app/apollo-mv-single-step/upsell-mv/) |

**Receipt**

| Variant | Description | Preview |
|---------|-------------|---------|
| `receipt` | Order confirmation page | [preview](https://nextcommerce-campaign-templates.netlify.app/apollo/receipt/) |

**Pre-checkout pages (landing + presell)**

Every checkout template includes `presell.html` and `landing.html` — a full presell → landing → checkout funnel. The `landing` slug is the composable section library — browse `landing/index` to see every section, then copy the `_includes/` files you want into your own slug. See [docs/pre-checkout-pages.md](docs/pre-checkout-pages.md) for usage details.

| Template | Description | Preview |
|----------|-------------|---------|
| `[any slug]` · presell | Advertorial "10 reasons" article | [apollo example](https://nextcommerce-campaign-templates.netlify.app/apollo/presell/) |
| `[any slug]` · landing | Composable landing page | [apollo example](https://nextcommerce-campaign-templates.netlify.app/apollo/landing/) |
| `landing` | Full section showcase (every component) | [preview](https://nextcommerce-campaign-templates.netlify.app/landing/index/) |

## Migration notes

Starter `bump-check01.html` order bumps default to a single visible sale price row. Existing cloned campaigns that want the struck `originalUnitPrice` row should set `pricing_mode: discounted` (the legacy `show_compare_price=true` still works); leave both unset when the bump should render only the current `unitPrice`/ea price.

All four bump partials (`bump-check01/02/03.html`, `bump-switch01.html`) are now a single canonical source in `_shared/checkout/_includes/`, generated into every family by `npm run sync:shared` — edit the `_shared` source, never a family copy.

**Promo banner** — every checkout family renders the top promo bar at build time from `promo_banner` page frontmatter via `promo-banner.html` (canonical in `_shared/checkout/_includes/`). Delete the `promo_banner` block to remove the banner: nothing renders and no space is reserved. `promo_banner.variant` is `slim` (default, the Apollo one-liner) or `classic` (promo-code bar with optional top bar and countdown). To switch sales, edit `promo_banner` and redeploy; there is no date schedule. `?banner=n` and `?topbar=on|off` are applied before first paint. The old `<promo-banner>` web component and `promo-banner.js` are gone: they built the bar after paint and shifted the whole checkout down (issue #233). Full contract: [docs/campaign-page-kit-template-context.md](docs/campaign-page-kit-template-context.md#configuring-the-promo-banner-and-timer).

### Template configuration (Apollo and MV)

**Checkout component CSS lives in `next-core.css`.** Apollo, Apollo MV, and Olympus MV checkout layout styles (promo banner, checkout header, bundle cards, MV selector layout, checkout reveal, etc.) are in the shared **Promoted checkout component styles** block of canonical `src/olympus/assets/css/next-core.css`, byte-identical across all eight template families. Apollo/Apollo MV checkout pages typically load only `next-core.css` (via `base.html`) plus Swiper CDN CSS — not per-page checkout component stylesheets. Route-specific CSS that stays outside core: `variant-picker.css`, `exit-intent-popup.css`, landing/presell `tokens.css`.

**Apollo `bundle_card_style`** — on `apollo` checkout, set `bundle_card_style: "product" | "classic" | "tiles"` (default `product`). The `bundle-selector.html` dispatcher renders `bundle-card-product.html`, `bundle-card-classic.html`, or `bundle-card-tiles.html`. **Product** and **classic** show an additive `+X%` coupon badge via `data-next-discounts="voucher"` when a coupon is applied; **tiles** omits that badge and reflects coupon savings in struck/current pricing only.

**MV `selector_layout`** — on `apollo-mv-single-step`, `olympus-mv-single-step`, and `olympus-mv-two-step`, set `selector_layout: "grid" | "vertical"` under `checkout_step` (single-step) or `select_step` (two-step). Default `"grid"` keeps the current 3-up desktop layout; `"vertical"` stacks cards with `mv-cards--vertical`.

**MV variant swatches** — on the same three families, the slot dropdowns show each variant value as text unless the page front matter names a swatch for it: `checkout_step.swatches` (single-step checkout), `select_step.swatches` (two-step select page), `upsell_offer.swatches` (MV upsell). The shape is attribute code → package ID → `{ image }` or `{ hex }` (hex on `color` only). No colour names live in JavaScript. Pages load `js/mv-variant-swatches.js` before the MV checkout / upsell script. Full contract: `docs/campaign-page-kit-template-context.md`.

**Two bump slots (Apollo and Apollo MV)** — `selector_order_bump_variant` controls the product-card `check03` bump immediately below the bundle/MV selector (`"check03"` or `"none"`). `order_bump_variant` controls only the later `.order-bumps` form-section slot (`"check01"`, `"switch01"`, `"check01+switch01"`, etc.) — not every bump on the page. Configure `check03` via `order_bump.check03.*` frontmatter only.

**Composable upsell pages (all families)** — every upsell page in every family is built from one interchangeable partial set: `upsell-announcement` → `upsell-header-bar` (`steps` | `logo`) → `upsell-hero` (`band` | `card` with countdown) → `upsell-offer` (the shell; `offer_type` = `tier-cards` | `tier-pills` | `stepper` | `single`) → `upsell-body` (`reviews` | `features` | `comparison` | `steps` sections) → `upsell-closing-cta` (`cta` | `card`). Layout knobs live in `upsell_layout` (`boxed`, `media: carousel | image | grid | video`, `media_position`), a native video in `upsell_video`, trust cards in `upsell_guarantees`. Compare `upsell-bundle-stepper.html` with `upsell-vsl.html`: same offer type, completely different page from frontmatter alone.

**Checkout reveal** — opt in with `checkout_reveal: true` and optional `checkout_reveal_cta` on Apollo and Apollo MV checkouts. Bundles and Add to Cart show first; the payment form reveals on click (`checkout-apollo.js` / `checkout-apollo-mv-full.js`).

## npm scripts

Run these inside the repository root:

```bash
npm run dev              # interactive campaign picker + dev server
npm run build            # build all campaigns to _site/
npm run clone            # duplicate an existing local campaign to a new slug
npm run compress         # optimise images
npm run compress:preview # preview compression savings without writing files
npm run config           # set Campaigns App API keys
npm run start            # interactive launcher (dev / compress / clone / config menu)
npm run migrate          # migrate campaigns.json from old array format to current key-based format
```

---

## Deploy your campaign

See [docs/campaign-page-kit-template-context.md](docs/campaign-page-kit-template-context.md) for deployment instructions covering Netlify, Vercel, GitHub Pages, and generic static hosting.

---

## AI development rules

Copy [docs/campaign-page-kit-template-context.md](docs/campaign-page-kit-template-context.md) into your project root as `CLAUDE.md` before using an AI assistant to build or modify templates.

```bash
curl -o CLAUDE.md https://raw.githubusercontent.com/NextCommerceCo/campaign-cart-starter-templates/main/docs/campaign-page-kit-template-context.md
```

Or pass `--ai-context claude` to `campaign-init` and it will write `CLAUDE.md` automatically during setup. Re-running `campaign-init --ai-context claude` refreshes it from the latest upstream; add `--keep-ai-context` to preserve any hand edits. Other supported targets: `--ai-context cursor` (`.cursor/rules/`), `--ai-context copilot` (`.github/copilot-instructions.md`), `--ai-context codex` (`AGENTS.md`).

This gives your AI assistant the context it needs to work correctly with Campaign Cart templates — project structure, Liquid filters, SDK attributes, config, and task checklists. Without it, the assistant will not know the correct SDK version, required `campaigns.json` fields, or how to use `campaign_asset` / `campaign_link` / `campaign_include`.

Pre-checkout **landing** and **presell** deep dive (Tailwind production build, same-slug presell, CTAs): [docs/pre-checkout-pages.md](docs/pre-checkout-pages.md).

Commerce surface routing for agents and contributors: [docs/commerce-surface-catalog.md](docs/commerce-surface-catalog.md). Use this catalog to map designed HTML to template-family commerce surfaces, and ask for a human checkpoint when family confidence is ambiguous.

For other AI tools: Cursor loads rules from `.cursor/rules/`, Windsurf from `.windsurfrules`. The file content works for all of them — only the filename/location differs.

---

## SDK documentation

- [Official docs](https://cart-sdk.nextcommerce.com/latest/)
- [SDK source](https://github.com/NextCommerceCo/campaign-cart)

## Template verification evidence

[`template-verification.json`](template-verification.json) records historical proof that named template families passed the SDK contract gates on a specific source commit. It is evidence, not the source of truth for current template metadata.

Current SDK versions come from `_data/campaigns.json`; public picker availability comes from `templates.json`; commerce-family membership comes from `docs/commerce-surface-catalog.json`; and source paths are derived as `src/<family>`. The evidence manifest stores only facts unique to verification: the verified SDK version, source SHA and Git-index fingerprint, durable CI links, verification time, and Campaigns OS status.

The required CI gate validates the manifest schema, evidence references, and complete family coverage. It does not require the current corpus to match historical evidence. After build and SDK lint finish, `npm run report:template-verification:freshness` compares the current Git-index fingerprint and SDK metadata with the recorded evidence and emits informational warnings when development has moved ahead. A stale evidence record therefore means “not re-verified since this source,” not “templates are broken.”

Re-certification is automated: when `lint:sdk` passes on `main` and the recorded evidence is stale, the `refresh-template-verification` workflow regenerates the manifest against that exact commit and pushes it to the `bot/recertify-template-evidence` branch. The refresh records mechanical facts only (SDK version, source SHA, fingerprint, CI run link); `campaigns_os_status` is never changed automatically.

**If you change templates or bump the SDK, expect this follow-up:** this repo doesn't allow Actions to open PRs, so after preparing the branch the workflow posts a **bot comment on your just-merged PR** with a one-click link to open the re-certification PR from `bot/recertify-template-evidence`. Follow the link, review the one-file diff, and merge — a human-opened PR runs CI normally. (Direct pushes to `main` have no PR to ping; the same link lands in the workflow run's step summary.) Trade-offs of automating this last step further are documented in [issue #131](https://github.com/NextCommerceCo/campaign-cart-starter-templates/issues/131).

To record evidence by hand (e.g. from a local checkout of a commit that passed CI):

1. Check out the exact commit the CI run verified, with no uncommitted changes to the verification inputs.
2. Run `npm run refresh:template-verification -- --sha <commit> --run-url <CI run URL> --completed-at <ISO time>`.
3. Run `npm run check:template-verification` and commit the updated manifest.

New families may be present without an evidence reference; consumers must describe them as not yet verified. Short-lived deploy-preview URLs are not valid evidence.

---

## Adding more templates or variants

**Add another starter template** — run `npx campaign-init` again in the same project. It picks up your existing `_data/campaigns.json` and adds a new entry alongside the others.

**Duplicate an existing campaign** — once you have one campaign and want a second derived from it (variant testing, region-specific copy, etc.):

```bash
npm run clone
```

You'll be prompted to pick a source campaign and enter a new slug. The folder is copied, `_data/campaigns.json` gets a new entry, and the new campaign is ready to edit.

---

## Working on these templates (contributors only)

If you want to edit the templates *in this repo* — to fix a bug or contribute a new template — clone the repo directly:

```bash
git clone https://github.com/NextCommerceCo/campaign-cart-starter-templates.git
cd campaign-cart-starter-templates
npm install
npm run dev
```

This is the contributor path. Most users should use `npx campaign-init` (above) instead — it pulls from this repo over the network without needing a local clone.
