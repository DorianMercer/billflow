CREATE TABLE usage_records (
  id BIGSERIAL PRIMARY KEY,
  subscription_item_id BIGINT NOT NULL REFERENCES subscription_items(id),
  quantity BIGINT NOT NULL,
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
