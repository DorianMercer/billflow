# 0006 - Idempotent write endpoints

## Status
Accepted

## Decision
Mutating API calls accept an idempotency key; a repeated key returns the original
result instead of repeating the action.

## Consequences
Safe client retries on flaky networks - a retried "create payment" never double
charges. Keys are remembered per process here; production persists them.
