CREATE TABLE payments (
  id BIGSERIAL PRIMARY KEY,
  invoice_id BIGINT NOT NULL REFERENCES invoices(id),
  amount_cents BIGINT NOT NULL,
  status TEXT NOT NULL DEFAULT 'succeeded',
  method TEXT NOT NULL DEFAULT 'card',
  failure_code TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
