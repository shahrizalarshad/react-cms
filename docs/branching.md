# Branching Strategy

- Default branch: `main`
- Short-lived branches named by type and scope:
  - `feat/<scope>` — new features
  - `fix/<scope>` — bug fixes
  - `chore/<scope>` — tooling, deps, CI updates
  - `docs/<scope>` — documentation-only changes
- Use conventional commits in PRs (e.g., `feat: add content list page`).
- Require at least one reviewer; CI (lint, test, build) must pass before merge.

## Pull Request Guidelines
- Keep PRs small and focused.
- Include tests and update docs when applicable.
- Link issues and describe changes, risks, and testing notes.