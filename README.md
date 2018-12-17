# billflow

A B2B **subscription billing & invoicing platform**: organizations onboard
customers, define products/plans (flat, per-seat and metered tiered pricing),
run subscriptions through their lifecycle, and bill them automatically with
proration, coupons, tax, dunning retries, credit notes and a double-entry ledger.

## Architecture
Layered Node.js. The domain runs against a narrow repository interface, so the
whole test-suite executes on an in-memory `Store` with no database; production
swaps in a Postgres-backed store (schema in `db/migrations/`).

```
src/
  store.js           repository interface (in-memory; pg in prod)
  clock.js           injectable time source (testable periods/dunning)
  lib/               money, validation, metrics
  repos/             one repository per table (25 tables)
  services/          pricing, proration, discount, tax, invoicing, payments,
                     dunning, usage, subscriptions, webhooks, billing_run, reporting
  http/              Express API (routes over the services)
bin/billflow.js      admin CLI (billing-run, mrr)
db/migrations/       PostgreSQL schema
test/                unit + integration tests (node test/run.js)
docs/                architecture, ADRs, schema, API, runbook, threat model
```

## Run
```
npm install
node scripts/seed.js
npm start            # http://localhost:3000
npm test             # node test/run.js
npm run billing-run  # nightly billing job
```

## Highlights
- **Graduated tiered pricing** and **metered usage** billing
- **Proration** on mid-cycle plan/seat changes (see the diagram)
- **Dunning** with a capped exponential retry schedule `[1,3,5,7]` days
- **Double-entry ledger** posted on every payment
- Signed **webhooks** (HMAC-SHA256) and an **events** stream
- 25-table normalised schema; MRR/ARR/churn reporting

See `docs/` and the screenshots below.


## Screenshots

| Admin - revenue dashboard | Admin - subscriptions |
|---------------------------|------------------------|
| ![dash](docs/screenshots/admin-dashboard.png) | ![subs](docs/screenshots/admin-subscriptions.png) |

| Admin - invoice & dunning timeline | Customer portal - billing home |
|------------------------------------|--------------------------------|
| ![inv](docs/screenshots/admin-invoice.png) | ![portal](docs/screenshots/portal-home.png) |

| Customer portal - invoices | Schema (25 tables) |
|----------------------------|--------------------|
| ![pinv](docs/screenshots/portal-invoices.png) | ![er](docs/screenshots/er-diagram.png) |

| Dunning retry schedule | Proration |
|------------------------|-----------|
| ![dun](docs/screenshots/dunning-diagram.png) | ![pro](docs/screenshots/proration-diagram.png) |
