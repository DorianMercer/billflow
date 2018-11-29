# Architecture

billflow is a layered Node.js service. Dependencies point inward:

`http` / `cli` -> `services` -> `repos` -> `store`

- **store** is the only place that knows about persistence. It exposes a tiny
  interface (`insert/get/find/update/remove`). Tests use an in-memory
  implementation; production uses a Postgres-backed one with identical shape.
- **repos** are one module per table. They contain no business logic.
- **services** hold all billing rules and depend only on repos + `clock`.
- **clock** is injected so billing periods and dunning schedules are deterministic
  under test (`setNow`).

This keeps the billing engine (the valuable, intricate part) unit-testable in
milliseconds without a database, while production swaps the store at the edge.
