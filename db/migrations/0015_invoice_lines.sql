CREATE TABLE invoice_lines (
  id BIGSERIAL PRIMARY KEY,
  invoice_id BIGINT NOT NULL REFERENCES invoices(id),
  description TEXT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  unit_amount_cents BIGINT NOT NULL,
  amount_cents BIGINT NOT NULL,
  proration BOOLEAN NOT NULL DEFAULT false
);
