# Threat model (STRIDE, abridged)

- **Spoofing** - API keys are stored hashed (prefix + hash); webhook receivers
  verify HMAC signatures with a per-endpoint secret.
- **Tampering** - all money is server-computed; clients never send totals.
- **Repudiation** - `audit_logs` and an append-only `events` stream record every
  state change with actor + timestamp.
- **Information disclosure** - PANs are never stored; only brand + last4. Tenancy
  is enforced by `org_id` scoping on every query.
- **DoS** - the billing run is bounded and idempotent; dunning is capped.
- **Elevation of privilege** - role checks at the service boundary; least-privilege
  API-key scopes.
