# 0004 - Dunning retry backoff

## Status
Accepted

## Decision
Failed renewal charges retry on a capped schedule of `[1, 3, 5, 7]` days. After
the last attempt the invoice is `uncollectible` and the subscription is flagged.

## Consequences
Bounded retries avoid harassing customers and card networks while still
recovering most involuntary churn. The schedule is data, easy to tune per plan.
