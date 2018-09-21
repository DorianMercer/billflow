CREATE TABLE events (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT,
  type TEXT NOT NULL,
  data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
