# Contributing

- `npm test` must pass (it runs `node test/run.js`).
- One repository per table; no business logic in repos.
- All money in integer cents. New billing rules go in `src/services/` with a test.
- Conventional Commits. Feature branches merge with `--no-ff`.
