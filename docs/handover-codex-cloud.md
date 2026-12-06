# Finance Workbench — Codex Cloud Handover

Date: 2026-12-06
Repository: https://github.com/techbuzzs/finance

## Objective

Continue improving the visual design and navigation of the 1,000-tool Finance Workbench. The product should feel like a polished tool directory: visual, scannable, searchable, and easy to navigate without a long text-heavy page.

## Visual references supplied by the user

Use the supplied screenshots as inspiration, not as source code:

- JellyKit: large category hero, count badge, featured cards, strong sidebar navigation, local-first status.
- Backbencher: category title with icon, tool count, compact search/filter, flagship tool card, colorful tool cards, favorites.
- System Design: persistent hierarchy/sidebar, clear breadcrumbs, progress/status chips, visual content area, responsive panels.

## Current implementation

- 1,000 calculator routes are present and verified.
- `/tools/` has a searchable directory.
- First view shows visual category tiles and featured tools.
- Selecting a category shows a second-level subcategory tile view.
- Selecting a subcategory reveals the individual calculator cards.
- Search bypasses hierarchy and shows matching tools directly.
- Investopedia glossary link is present.
- Cloudflare Worker is deployed at https://finance.004044.xyz.
- GitHub source is `techbuzzs/finance`.
- Vercel custom domain is configured, but recent uploads may be blocked by the Vercel free upload quota.

## Next visual work

1. Add a persistent left navigation rail on desktop with Home, Recent, Favorites, All tools, and category groups.
2. Add favorites and recently-used state to tool cards; use local storage only.
3. Give each category a consistent icon, accent color, short tagline, and count.
4. Replace generic glyphs with a deliberate finance icon set (lucide icons are acceptable).
5. Add a category hero panel with title, description, count, and featured tools, inspired by the JellyKit layout.
6. Make calculator cards more visual: icon, group badge, difficulty, one-line description, and favorite button.
7. Add breadcrumbs such as `All tools / Options / Pricing & Greeks`.
8. Add a sticky search/filter bar and a compact mobile category drawer.
9. Add empty states, keyboard navigation, and a `Ctrl+K` command/search palette.
10. Preserve direct links and query state so browser back/forward works naturally.

## Acceptance criteria

- A new user can reach a relevant tool in three visible decisions or fewer.
- The initial viewport contains no long calculator list.
- Category and subcategory screens remain visually distinct.
- Cards are scannable without reading paragraphs.
- Search works across names, descriptions, groups, and synonyms.
- Mobile layout is usable at 390px width.
- Run `npm run build` and `npm run test:catalog` before publishing.

## Local verification

```powershell
npm install
npm run test:catalog
npm run build
```

## Deployment notes

Cloudflare Pages project creation is quota-blocked, so the static Worker path is used. Deploy with Wrangler after building. Vercel is connected to the same public GitHub repository where possible; if its upload quota is exhausted, leave the source and Cloudflare deployment verified and document the Vercel pending state.

