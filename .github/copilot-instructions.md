# Order desk lab

- Vite and TypeScript, no framework. The page is `index.html` and `src/main.ts`.
- Business rules live in `src/` as plain functions without DOM access.
- Unit tests: `npm test` (Vitest, `tests/`). Browser tests: `npm run test:e2e` (Playwright, `e2e/`).
- Use what the repo already has. Ask before adding a dependency.
- Expected values in tests come from the issue, written as numbers.
