# 0001 - Money as integer minor units

## Status
Accepted

## Decision
All monetary amounts are stored and computed as integer cents. Floating point is
never used for money.

## Consequences
No rounding drift across proration, tax and discounts. Display formats divide by
100 at the very edge. Allocation uses a largest-remainder split so parts always
sum back to the whole.
