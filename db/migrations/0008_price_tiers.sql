CREATE TABLE price_tiers (
  id BIGSERIAL PRIMARY KEY,
  plan_id BIGINT NOT NULL REFERENCES plans(id),
  up_to BIGINT,
  unit_amount_cents BIGINT NOT NULL,
  flat_amount_cents BIGINT NOT NULL DEFAULT 0
);
