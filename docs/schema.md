# Database schema (25 tables)

organizations, users, api_keys, customers, products, plans, price_tiers,
subscriptions, subscription_items, usage_records, coupons, tax_rates, invoices,
invoice_lines, payments, payment_methods, refunds, credit_notes, ledger_entries,
dunning_attempts, webhook_endpoints, webhook_deliveries, events, audit_logs.

Money columns are `BIGINT` cents. Status columns are constrained enums. See
`docs/screenshots/er-diagram.png` and the per-table files in `db/migrations/`.
