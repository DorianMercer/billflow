CREATE TABLE coupons (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  code TEXT NOT NULL,
  percent_off INT,
  amount_off_cents BIGINT,
  duration TEXT NOT NULL DEFAULT 'once',
  max_redemptions INT,
  times_redeemed INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
