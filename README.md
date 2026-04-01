# Local B2B Lead Scanner

Local B2B Lead Scanner is scanner #1 in a planned family of 5 scanner SaaS products. It helps agencies, freelancers, and outbound teams scan a local market, identify businesses with weak visibility, save the best prospects, annotate them, and export lead lists fast.

## What this product does

- Landing page with Local B2B copy driven by product config
- Dashboard for scanning city + niche combinations
- Demo-first local business lead source with 100 seeded leads
- Explainable scoring for visibility, opportunity, and overall lead quality
- Persistent save, hide, tag, and note behavior with Prisma + SQLite
- CSV exports for current filtered results and saved leads
- Placeholder upgrade modal and analytics hook points
- Shared project structure meant to be cloned for the other 4 scanners

## Tech stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS v4
- Prisma
- SQLite
- React 19
- Lucide React

## Local run instructions

1. Install dependencies

```bash
npm install
```

2. Generate Prisma client

```bash
npm run db:generate
```

3. Push the schema to SQLite

```bash
npm run db:push
```

4. Seed demo data

```bash
npm run db:seed
```

5. Start the app

```bash
npm run dev
```

6. Open `http://localhost:3000`

## Demo mode

Demo mode is enabled by default. The app uses a seeded local B2B source adapter unless `SCANNER_ENABLE_LIVE_SOURCES="true"` is set.

Seeded cities:

- Orlando, FL
- Tampa, FL
- Jacksonville, FL
- Atlanta, GA
- Dallas, TX

Seeded niches:

- Roofer
- Plumber
- HVAC
- Med Spa
- Dentist

## Where product config lives

Product metadata and brand-swappable values live in [lib/config/product.ts](/C:/Projects/scanner%20project/scanner%202/lib/config/product.ts).

This is where you change:

- product name
- headline and subheadline
- CTA copy
- pricing tiers
- entity labels
- score labels
- default niche, city, and state
- export prefix
- domain placeholder
- meta title and description

## Where scoring config lives

Scoring logic lives in [lib/scoring/business-lead-scoring.ts](/C:/Projects/scanner%20project/scanner%202/lib/scoring/business-lead-scoring.ts).

This file controls:

- config-driven weights
- explainable score reasons
- visibility score
- opportunity score
- final lead score blend

## Where adapters live

Source adapters live in:

- [lib/sources/index.ts](/C:/Projects/scanner%20project/scanner%202/lib/sources/index.ts)
- [lib/sources/demo-source.ts](/C:/Projects/scanner%20project/scanner%202/lib/sources/demo-source.ts)
- [lib/sources/live-placeholder.ts](/C:/Projects/scanner%20project/scanner%202/lib/sources/live-placeholder.ts)

The demo data generator lives in [lib/demo/business-leads.ts](/C:/Projects/scanner%20project/scanner%202/lib/demo/business-leads.ts).

## Shared scanner architecture

Current top-level structure:

- `/app`
- `/components/shared`
- `/components/product`
- `/lib/config`
- `/lib/scoring`
- `/lib/sources`
- `/lib/enrichment`
- `/lib/export`
- `/lib/demo`
- `/lib/server`
- `/db`
- `/types`
- `/public`

## What should stay shared across all 5 scanners

- shared UI primitives in `components/shared`
- dashboard shell and interaction patterns
- landing section composition pattern
- results table pattern
- filter panel pattern
- save/hide/tag/note persistence behavior
- scoring engine pattern with reasons
- source adapter pattern
- export builder
- analytics placeholder pattern
- env variable keys
- deployment checklist structure

## What should change per product

- `lib/config/product.ts`
- demo data and source adapters
- scoring logic details
- product-specific landing copy
- lead-entity language and table columns
- export prefix
- domain and SEO metadata

## How to clone this for scanners 2 through 5

1. Duplicate the repo.
2. Replace the product config file.
3. Swap in the new lead schema, demo data, and source adapter details.
4. Keep shared UI, export, persistence, env keys, and deployment flow.
5. Update the landing page and product dashboard copy while preserving shared shells and interaction patterns.

## Deployment notes

Use one deployable Next.js app per scanner and keep the deployment pattern the same:

1. Deploy to Vercel or a similar Node-friendly host.
2. Set `DATABASE_URL`, `NEXT_PUBLIC_PRODUCT_DOMAIN`, and `SCANNER_ENABLE_LIVE_SOURCES`.
3. Run Prisma generate, db push, and seed during setup.
4. Attach the scanner-specific domain.

See [deployment.md](/C:/Projects/scanner%20project/scanner%202/deployment.md) for the repeatable deployment checklist.

## Key files

- Landing page: [components/product/landing-page.tsx](/C:/Projects/scanner%20project/scanner%202/components/product/landing-page.tsx)
- Dashboard: [components/product/dashboard-client.tsx](/C:/Projects/scanner%20project/scanner%202/components/product/dashboard-client.tsx)
- Product config: [lib/config/product.ts](/C:/Projects/scanner%20project/scanner%202/lib/config/product.ts)
- Scoring: [lib/scoring/business-lead-scoring.ts](/C:/Projects/scanner%20project/scanner%202/lib/scoring/business-lead-scoring.ts)
- Source layer: [lib/sources/demo-source.ts](/C:/Projects/scanner%20project/scanner%202/lib/sources/demo-source.ts)
- Persistence service: [lib/server/leads.ts](/C:/Projects/scanner%20project/scanner%202/lib/server/leads.ts)
- Prisma schema: [prisma/schema.prisma](/C:/Projects/scanner%20project/scanner%202/prisma/schema.prisma)
