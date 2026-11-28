# Effortless Interior Design

Website for Holly Lomax's interior design studio: on site design, remote design and the Home Schooled membership.

## Getting started

```sh
nvm use 24        # Node 22.17+ also works locally
npm install
cp .env.example .env
npm run dev
```

## Scripts

- `npm run dev`: start the dev server
- `npm run build` / `npm run preview`: production build and preview
- `npm run check`: type check
- `npm run lint` / `npm run format`: Prettier and ESLint
- `npm run test:unit`: Vitest
- `npm run test:e2e`: Playwright browser tests (first run: `npx playwright install`)

See [AGENTS.md](AGENTS.md) for conventions, database safety rules and the git workflow.
