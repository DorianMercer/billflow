# 0005 - Tenant scoping by org_id

## Status
Accepted

## Decision
Every customer-facing row carries an `org_id`; queries are always scoped to the
caller's organization. There is no cross-tenant read path in the service layer.

## Consequences
Strong isolation between tenants. Reports that span tenants (internal ops only)
go through a separate, audited admin path.
