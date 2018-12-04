# Runbook

## Nightly billing run
`npm run billing-run` renews every subscription whose period has ended, attempts
the charge, and enqueues dunning on failure. Idempotent per period.

## A charge processor outage
Dunning will naturally retry on the `[1,3,5,7]` schedule. If the outage is known,
pause the run (set `BILLFLOW_PAUSE=1`) to avoid burning retry attempts, then
resume; due retries are picked up on the next run.

## Webhook backlog
`webhook_deliveries` with a null `delivered_at` are pending. Re-drive with
`bin/billflow.js` (operators only). Signatures are HMAC-SHA256 over `ts.body`.

## Reconciliation
The ledger must balance: sum(debits) == sum(credits) per invoice. A nightly check
alerts on drift.
