# SEO & Structured Data Guide

How this site's search/SEO layer works and what to check when adding or
changing pages. Read this before creating a new page, adding a service,
publishing a blog post, or changing business information.

## The big picture (plain language)

Search engines read two things on every page:

1. **Metadata** — the `<title>`, meta description, canonical URL, and
   Open Graph/Twitter tags. These control the title + snippet shown in
   search results and when the page is shared on social media.
2. **Structured data (JSON-LD "schema")** — hidden `<script
   type="application/ld+json">` blocks describing *what the page is about*
   in a machine-readable way: the business, its services, FAQs, blog posts,
   and breadcrumbs. None of it is visible to visitors. It helps Google
   understand the business and can produce richer search results
   (breadcrumbs, business info panel, etc.).

Everything on this site is generated from **one file**:
`src/lib/seo.ts`. Never hardcode business details (phone, address, hours,
social links, map URLs) or schema blocks in a page — update `seo.ts` and
every page follows automatically.

## What's in `src/lib/seo.ts`

| Export | Purpose |
| --- | --- |
| `SITE_URL`, `SITE_NAME`, `OG_IMAGE_PATH` | Canonical domain, business name, default share image |
| `BUSINESS` | All real business facts: name, phone, email, address, geo pin, hours (display strings + structured), social profiles, map URLs, studio photos |
| `BUSINESS_ID` | Stable `@id` `https://smoothskinniagara.com/#business` — every other schema links to this. Do not change it. |
| `SERVICES` / `serviceBySlug(slug)` | The registry of real services offered. Add/remove services here only. |
| `pageMetadata({title, description, path, index?, images?, keywords?})` | Generates title, meta description, canonical, OG/Twitter tags for any page |
| `localBusinessJsonLd()` | The `BeautySalon` schema — emitted once in `(site)/layout.tsx`, so it's on every public page |
| `webSiteJsonLd()` | `WebSite` schema — homepage only |
| `serviceJsonLd(service)` | `Service` schema for one treatment page |
| `servicesItemListJsonLd()` | `ItemList` of all services — `/treatments` page only |
| `faqPageJsonLd(questions)` | `FAQPage` schema from real, visible FAQ content |
| `breadcrumbJsonLd(items)` | `BreadcrumbList` matching the visible breadcrumb trail |
| `reactNodeToText(node)` | Strips JSX to plain text (used to build FAQ answers) |

Schemas are emitted with the `<JsonLd data={...} />` component
(`src/components/JsonLd.tsx`) inside a `layout.tsx` or `page.tsx` — they
must be in **server-rendered HTML**, never added by client-only code.

## Checklists

### Adding a new service/treatment page

1. Add the service to `SERVICES` in `src/lib/seo.ts` (slug, name,
   serviceType, path, description, image, and `priceRange` **only if real
   prices are published on the page**).
2. Create the page under `src/app/(site)/<slug>/`.
3. In its `layout.tsx`, copy the pattern from
   `src/app/(site)/laser-hair-removal/layout.tsx`:
   - `export const metadata = pageMetadata({ title, description, path })`
   - `<JsonLd data={serviceJsonLd(serviceBySlug("<slug>")!)} />`
   - `<JsonLd data={breadcrumbJsonLd([{name:"Home",path:"/"},{name:"...",path:"/<slug>"}])} />`
   - If the page has a visible FAQ section, also emit
     `<JsonLd data={faqPageJsonLd(<faq items>)} />`
4. Add the page to `src/app/sitemap.ts` and check whether it belongs in the
   nav/treatments listing.
5. The new service automatically appears in `hasOfferCatalog` on the
   business schema and the `/treatments` ItemList — no extra wiring.

### Adding a regular page (about-style, non-service)

- `pageMetadata({...})` for metadata.
- `breadcrumbJsonLd` matching the page's real breadcrumb trail (see
  `about-us/layout.tsx` for the pattern).
- Add it to `src/app/sitemap.ts` only if it should be indexed; for
  utility/form pages pass `index: false` to `pageMetadata`.

### Adding a blog post

1. Add an entry to `BLOG_POSTS` in `src/lib/blog-posts.ts` — the
   `BlogPosting` schema (`blogPostJsonLd()`) is generated automatically
   with headline, description, image, `Person` author, publisher → business,
   dates, and `mainEntityOfPage`. Just fill the entry's fields honestly.
2. The post template already emits the schema + breadcrumbs — nothing else
   to wire.

### Adding/editing FAQ content

- FAQ data lives in `src/lib/*-faq.tsx` (e.g. `laser-faq.tsx`,
  `eyelash-faq.tsx`), NOT inside client components. Edit the question/answer
  items there; the visible FAQ and the `FAQPage` schema both consume the
  same source, so they can never drift apart.
- Only mark up FAQs that are **actually visible** on the page.
- Note: Google no longer shows FAQ rich results — we keep FAQPage schema
  because it's still valid structured data, not for rich snippets.

### Changing business info (hours, phone, address, socials)

- Change it **once** in `BUSINESS` (`src/lib/seo.ts`). The footer, contact
  page, map links, and the LocalBusiness schema all read from it.
- `BUSINESS.hours` = the display strings shown to visitors.
  `BUSINESS.openingHours` = the structured version for Google. Keep them
  consistent — schema.org can only express *regular weekly* hours (e.g.
  "every other Saturday" can't be represented; we list it as a normal
  Saturday slot).
- `BUSINESS.geo` is the exact map pin (43.0863771, -79.1448002), not the
  map viewport center — don't regress it.
- Also update the Google Business Profile separately if the change is real
  — the schema should match the GBP, not lead it.

## Rules — what NOT to do

- **Never invent data**: no made-up prices, ratings, review counts,
  service claims, or FAQs that aren't on the page.
- **No Review/AggregateRating schema** on the business — self-serving
  review markup violates Google's guidelines and can forfeit rich results.
- **Don't change `@id` values** — `#business`, `#website`, `#services`,
  `<page>#service`, `<post>#blogposting` are stable identifiers.
- **No schema for disabled/hidden pages** (`_disabled/` routes stay out of
  sitemap and carry no live markup).
- **Don't duplicate `localBusinessJsonLd()`** — it lives in the site
  layout; per-page blocks should only add Service/FAQ/Breadcrumb/etc.
- JSON-LD must be in the server HTML. If you find yourself needing schema
  inside a `"use client"` file, move the data to a server-safe `src/lib/`
  file instead (like the `*-faq.tsx` modules).

## Verifying changes

```bash
pnpm build          # must pass (also runs prisma generate)
pnpm lint           # new errors in files you touched = fix; many pre-existing warnings are normal
pnpm start          # then check the served HTML:
curl -s http://localhost:3000/<page> | grep -o 'application/ld+json'
```

Then validate the markup:

- https://validator.schema.org/ — "Fetch URL" on the live page (or paste
  the page's JSON-LD under "Code snippet" for a local build). Target:
  **0 errors**; only fix warnings that represent real, applicable data.
- https://search.google.com/test/rich-results — run against the production
  URL after deploy.
- Also confirm every `src/app/sitemap.ts` URL returns the expected schema
  types (homepage: BeautySalon+WebSite; service pages:
  BeautySalon+Service(+FAQPage)+BreadcrumbList; blog posts:
  BeautySalon+BlogPosting+BreadcrumbList).

## General SEO practices to keep

- One `<h1>` per page; real, unique `title` + `description` per page via
  `pageMetadata` (don't reuse boilerplate text).
- Keep canonical URLs consistent — always the `https://smoothskinniagara.com`
  path, no trailing-slash variants.
- Real business name/address/phone must stay identical everywhere:
  schema, footer, contact page, GBP. NAP consistency is a core local-SEO
  signal.
- Images: descriptive `alt` text; prefer `next/image` where practical.
- Add new public pages to `sitemap.ts`; keep `robots.txt` clean — never
  block `/assets/` or page routes meant to be indexed.
- Internal linking: link related treatments/blog posts to each other with
  descriptive anchor text.
- Don't keyword-stuff titles/descriptions or schema fields — accurate,
  specific text beats padded text.
- After changing hours/services on the site, sync the Google Business
  Profile (schema/site and GBP should never contradict each other).
