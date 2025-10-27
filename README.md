# CMS Frontend (React + Vite)

This repository contains a React-based CMS frontend scaffolded with Vite and configured for code quality, testing, CI, and security-conscious defaults.

## Requirements & Plan
- Project requirements: `docs/requirements.md`
- Development plan: `docs/development-plan.md`

## Getting Started
- Prerequisites: Node.js 18+ (`.nvmrc` provided)
- Install dependencies: `npm ci` (or `npm install`)
- Run dev server: `npm run dev`
- Build for production: `npm run build`
- Preview build: `npm run preview`

## Quality & Testing
- Lint: `npm run lint`
- Format: `npm run format`
- Unit tests: `npm run test`
- Coverage: `npm run test:coverage`

## Configuration
- Environment variables: `.env.example` (copy to `.env`)
- Logging: toggle with `VITE_ENABLE_LOGGING`
- Vitest config: `vite.config.js` (`test` section)

## Branching Strategy
- Default branch: `main`
- Use short-lived branches: `feat/*`, `fix/*`, `chore/*`, `docs/*`
- Conventional commits encouraged (e.g., `feat:` / `fix:` / `chore:`)
- All PRs require at least one review and green CI.

## CI/CD
- GitHub Actions workflow runs lint, tests, and build on push/PR.

## Deployment (GitHub Pages)
- A Pages workflow (`.github/workflows/pages.yml`) builds and deploys on push to `main`.
- Steps to deploy:
  - Create a GitHub repository and push this project.
  - Ensure branch `main` is your default.
  - On first run, GitHub will provision Pages; the workflow publishes `dist`.
- The site will deploy to: `https://<your-username>.github.io/<repo-name>/`.
- Asset base is set dynamically using `BASE_PATH="/<repo-name>/"` during build.
- To deploy to a user site (root), set `BASE_PATH="/"` or remove it in the workflow.

### Push commands (example)
1) Initialize remote and push:
```
git remote add origin https://github.com/<your-username>/<repo-name>.git
git add .
git commit -m "chore: initial scaffold, tooling, tests, CI, deploy"
git push -u origin main
```
2) Check Actions tab for the Pages deployment run and published URL.

## Security & Error Handling
- Error boundaries wrap the app to catch unexpected UI errors.
- Basic security meta tags added; configure CSP via server headers.
- Avoid secrets in client; use `VITE_API_URL` for base URLs only.

## Code Structure
- `src/components` — UI components (includes `ErrorBoundary`)
- `src/lib` — utilities (includes `logger`)
- `src/test` — test setup for Vitest/JTL

## Contributing
- Open PRs against `main` with linked issues when possible.
- Ensure lint, tests, and build pass before requesting review.
