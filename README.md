# Rent a room — PG, Hostel & Room Rentals in Guwahati

An Airbnb-style marketplace for students looking for PGs, hostels and rooms on
rent in Guwahati. Built with **Next.js 16 (App Router)**, **Tailwind CSS 4**
and TypeScript. This is a frontend-first demo — all listings are mock data.

## Features

- **Homepage** — hero search, popular areas, featured stays, stay types,
  how-it-works and an owner CTA.
- **Search page** (`/search`) — keyword, type (PG / hostel / rent), gender,
  area, budget and amenity filters, plus sorting. Filter state is reflected in
  the URL so results are shareable.
- **Listing detail** (`/listing/[slug]`) — photo gallery, amenities, description,
  embedded map, owner call / WhatsApp buttons, similar stays. All 16 listings
  are prerendered at build time.
- **Favourites** (`/favourites`) — heart any listing; shortlist persists in
  `localStorage` with a live count in the header.
- **Owner submission** (`/list-your-property`) — validated form with a success
  state (demo only, nothing is stored).

## Getting started

```bash
npm install
npm run dev     # development server on http://localhost:3000
npm run build   # static export → out/ folder
npx serve out   # preview the production build locally
npm run lint    # eslint
```

## Deployment (GitHub Pages)

The app is configured as a **static export** (`output: 'export'` in
`next.config.ts`), so it runs on any static host. GitHub Pages deploys
automatically via `.github/workflows/deploy.yml`:

1. Push to `main` — the workflow builds the export and deploys it.
2. One-time setup: repo **Settings → Pages → Source → GitHub Actions**.
3. The site goes live at `https://mood-off.github.io/Rent-a-Room/`.

The workflow sets `BASE_PATH=/Rent-a-Room` at build time to match the repo
name — update it in `.github/workflows/deploy.yml` if the repo is renamed.

## Project structure

```
app/
  page.tsx                    # homepage
  search/page.tsx             # search + filters (Suspense-wrapped client panel)
  listing/[slug]/page.tsx     # detail pages via generateStaticParams
  favourites/page.tsx         # localStorage shortlist
  list-your-property/page.tsx # owner form
components/                   # Header, Footer, cards, search panel, forms
lib/
  data.ts                     # 16 mock listings, areas, filter logic
  types.ts                    # Listing / filter types
  favourites.ts               # localStorage-backed favourites store
```

## Notes

- Images come from `picsum.photos` and are served unoptimized (a static
  export has no image optimizer).
- `cacheComponents` / `partialPrefetching` are disabled because they are not
  supported with static exports (per the Next.js docs).
- Next.js 16 rules that matter here: `params`/`searchParams` are promises and
  must be read inside `<Suspense>` or prerendered via `generateStaticParams`.
