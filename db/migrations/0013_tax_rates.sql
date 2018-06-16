CREATE TABLE tax_rates (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  region TEXT NOT NULL,
  percentage NUMERIC(5,2) NOT NULL,
  inclusive BOOLEAN NOT NULL DEFAULT false
);
