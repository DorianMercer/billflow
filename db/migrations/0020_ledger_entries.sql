CREATE TABLE ledger_entries (
  id BIGSERIAL PRIMARY KEY,
  account TEXT NOT NULL,
  invoice_id BIGINT REFERENCES invoices(id),
  debit_cents BIGINT NOT NULL DEFAULT 0,
  credit_cents BIGINT NOT NULL DEFAULT 0,
  memo TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
