# Working on a NEXT campaign

Start with the existing project and the requested change. The [campaign build guide](https://developers.nextcommerce.com/docs/agent-setup) explains what to provide. Follow the [full agent instructions](https://developers.nextcommerce.com/agent-setup/prompt.md) for setup, checkout verification and launch.

## Before editing

1. Read the project instructions, `package.json`, lockfile and latest handoff. Identify the intended campaign slug, source pages, approved offer and acceptance criteria. A project may contain several unrelated campaigns. Keep existing pages, including starter pages omitted from the brief or Campaign Map. Get approval before deleting any page the user hasn't asked to remove.
2. Match `src/<slug>/` to its entry in `_data/campaigns.json`. Check the page frontmatter, layout, `assets/config.js` and pinned `sdk_version`. Keep the project's family, SDK version, tools and host unless asked to change them. Keep the template's existing `data-next-*` attribute names unless the task is a migration. Edit source files. Rebuild generated files under `_site/`.
3. If the project uses Campaigns OS, read its pinned instructions and any installed `.campaign-runtime/agent-context/`. Resume the matching Build Packet with that version's `next` command. A saved Map alone does not require installing a toolkit. Never scaffold over an existing project or overwrite its agent instructions.

## On every page

- **Solve it with the template and the SDK first.** Look for an existing partial, frontmatter option or `data-next-*` attribute before writing code. Write JavaScript only for UI the SDK doesn't cover, such as sliders, modals and animations. Never recompute cart, price or discount values, and never read them from rendered text.
- On landing and presell pages, bind prices to the relevant package or offer through the pinned SDK, including in headlines and buttons. Never hardcode prices from a design, brief or Campaign Map, even as fallback text.
- Inside `<template>`, use single-brace tokens such as `{item.name}`, not Liquid.
- Use `cdn.cachebucket.com` for files hosted by NEXT. If given a `cdn.29next.store` URL, change only the host.

## Read only what the task needs

Use local source and the matching template revision first. The links below show the public starters. Check the [Campaign Cart SDK docs](https://cart-sdk.nextcommerce.com/latest/) at the project's version before changing SDK behavior.

- **Layout, Liquid or links** — see [frontmatter](https://github.com/NextCommerceCo/campaign-cart-starter-templates/blob/main/docs/campaign-page-kit-reference.md#page-frontmatter) and [filters](https://github.com/NextCommerceCo/campaign-cart-starter-templates/blob/main/docs/campaign-page-kit-reference.md#liquid-template-filters). Keep paths scoped to the slug with `campaign_asset`, `campaign_link` and `campaign_include`.
- **Landing or presell** — use the [pre-checkout guide](https://github.com/NextCommerceCo/campaign-cart-starter-templates/blob/main/docs/pre-checkout-pages.md) for sections, styles and checkout links.
- **Checkout, shipping by tier, variants or receipt** — identify the existing partial in the [surface catalog](https://github.com/NextCommerceCo/campaign-cart-starter-templates/blob/main/docs/commerce-surface-catalog.md). Read `families[family].agentContract` in the [JSON catalog](https://raw.githubusercontent.com/NextCommerceCo/campaign-cart-starter-templates/main/docs/commerce-surface-catalog.json).
- **Upsells** — check [offer and routing examples](https://github.com/NextCommerceCo/campaign-cart-starter-templates/blob/main/docs/campaign-page-kit-reference.md#upsell-pages). On upsells and downsells, pair every SDK 0.5 `data-next-selector` with `data-next-defer` and every legacy `data-next-bundle-selector` with `data-next-upsell-context`. Include hidden selectors.
- **Tracking or hosting** — use [Set up tracking](https://developers.nextcommerce.com/docs/campaigns/tracking/getting-started) for the `campaigns.json` keys, or the [hosting guide](https://developers.nextcommerce.com/docs/campaigns/hosting). Keep vendor events isolated during previews. A placeholder tracking ID can still send events.

## Protect the offer

Preserve campaign and store identity, package and shipping `ref_id` values, quantities, discounts, renewal terms, payment fields and tracking bindings. On a clone, inventory these and replace only confirmed bindings for the destination. Treat starter prices, keys, ratings and vouchers as examples. If details are missing, continue with a local preview, state what is unverified and ask for the missing inputs together.

Keep credentials out of logs, prompts and commits. Never put an Admin token in browser code. Obtain separate approval for store access, store changes, test orders, external analytics sends, deployment and publishing.

## Verify and hand off

Run the project's build and applicable checks. For Page Kit, `npm run build` builds every campaign. Inspect the intended routes under `_site/`. Use the [task checklists](https://github.com/NextCommerceCo/campaign-cart-starter-templates/blob/main/docs/campaign-page-kit-reference.md#task-checklists) for the parts you changed.

Never place orders on a demo campaign, even with a test card. Confirm the preview uses the intended campaign before testing checkout.

If the funnel has upsells, open each upsell first in a fresh session and confirm the cart stays unchanged. With approval, use a test card and check both accept and skip paths. Compare the checkout, receipt and saved test order against the approved items and totals.

Report changed files, commands, evidence, gaps and the next step. Distinguish a successful local build from verified checkout behavior and approval to launch.
