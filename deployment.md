# Deployment Guide

## Goal

Deploy scanner #1, Local B2B Lead Scanner, with the same simple pattern intended for all 5 scanner products:

- one Next.js app per scanner
- one domain or subdomain per scanner
- same env variable names
- same deployment checklist
- same save/hide/tag/note workflow
- same adapter and scoring structure

## Recommended hosting pattern

Use Vercel or another simple Node-friendly platform. Keep each scanner as its own deployable app so branding, domains, and positioning stay separate while the code structure stays familiar.

## Environment variables

Use the same env keys across all scanners:

- `DATABASE_URL`
- `NEXT_PUBLIC_PRODUCT_DOMAIN`
- `SCANNER_ENABLE_LIVE_SOURCES`

Example local value:

```env
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_PRODUCT_DOMAIN="localb2bleadscanner.com"
SCANNER_ENABLE_LIVE_SOURCES="false"
```

## First deploy checklist

1. Push the scanner to its own repo.
2. Import the repo into Vercel.
3. Set the environment variables.
4. Run Prisma commands during initial setup:
   - `npx prisma generate`
   - `npx prisma db push`
   - `npm run db:seed`
5. Assign the domain for this scanner.
6. Smoke test landing page, dashboard, filters, save/hide/tag/note, and CSV export.

## SQLite notes

SQLite is perfect for local dev and fast MVP demos. For hosted persistence:

- keep SQLite for local builds and low-friction demos
- move to a persistent volume or SQLite-compatible hosted option if needed
- later swap to Postgres with Prisma if one of the scanners grows beyond SQLite comfort

## What stays shared across all 5 scanners

- `components/shared/*`
- `components/product/*` patterns
- `lib/config/*` structure
- `lib/scoring/*` pattern
- `lib/sources/*`
- `lib/export/*`
- `lib/enrichment/analytics.ts`
- `lib/server/*`
- `db/prisma.ts`
- `types/scanner.ts`
- App route structure in `/app`

## What changes per scanner

- `lib/config/product.ts`
- demo dataset in `lib/demo/*`
- source adapter implementations
- score weights and reasons
- landing page copy
- table columns and lead-entity language
- export filename prefix
- domain placeholder

## Repeatable clone flow for scanners 2 through 5

1. Duplicate this repo.
2. Replace `lib/config/product.ts`.
3. Swap demo data and source adapter logic.
4. Adjust score logic in `lib/scoring/*`.
5. Update product-specific table and drawer copy in `components/product/*`.
6. Keep shared components, deployment flow, env keys, and persistence behavior intact.
