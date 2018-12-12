# 0003 - Graduated tier pricing

## Status
Accepted

## Decision
Tiered prices are graduated: each tier's unit price applies only to the units
that fall within that tier (not volume pricing, where one tier applies to all).

## Consequences
Matches how customers reason about metered bills. `price_tiers` is ordered by
`up_to`; the final tier has a null bound. See `services/pricing.js`.
