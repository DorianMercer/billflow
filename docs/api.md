# HTTP API (v1)

- `GET /healthz` - liveness
- `GET /metrics` - Prometheus counters
- `POST /v1/customers` - create a customer
- `GET /v1/customers/:id` - fetch a customer
- `GET /v1/invoices` - list open invoices
- `POST /v1/invoices/:id/pay` - record a payment
- `GET /v1/subscriptions/:customerId` - a customer's subscriptions
- `POST /v1/subscriptions/:id/cancel` - cancel (optionally at period end)

Errors return `400` with `{ "error": "<message>" }`. See `docs/openapi.yaml`.
