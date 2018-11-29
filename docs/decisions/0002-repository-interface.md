# 0002 - A narrow repository interface

## Status
Accepted

## Decision
The domain depends on a small store interface rather than on a SQL driver. An
in-memory store backs the tests; a Postgres store backs production.

## Consequences
The billing engine is testable without a database and runs in milliseconds.
The trade-off is that complex reporting queries are expressed in code, not SQL;
heavy aggregates may later move into the pg store behind the same interface.
