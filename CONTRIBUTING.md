# Contributing Guide

## Branching & Commits
- Default branch: `main`
- Use short-lived branches: `feat/*`, `fix/*`, `chore/*`, `docs/*`
- Follow Conventional Commits for clarity (`feat:`, `fix:`, etc.).

## Pull Requests
- Keep PRs focused and small; link related issues.
- Ensure `npm run lint`, `npm run test -- --run`, and `npm run build` pass.
- Add/Update tests and docs as needed.
- At least one reviewer required; CI must be green.

## Code Quality
- ESLint and Prettier are mandatory; format before pushing.
- Write unit tests for components and utilities.
- Prefer pure functions and small components; avoid unnecessary complexity.

## Security & Privacy
- Do not store secrets in the client.
- Validate user input; sanitize any HTML content.
- Report vulnerabilities privately to maintainers.