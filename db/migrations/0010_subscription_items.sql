CREATE TABLE subscription_items (
  id BIGSERIAL PRIMARY KEY,
  subscription_id BIGINT NOT NULL REFERENCES subscriptions(id),
  plan_id BIGINT NOT NULL REFERENCES plans(id),
  quantity INT NOT NULL DEFAULT 1
);
