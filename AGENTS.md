# AGENTS.md

Guidance for coding agents (and humans) working on the Effortless Interior Design website.

## Stack

- SvelteKit 3 + Svelte 5 (runes forced), Vite 8, TypeScript 6. Adapter and compiler options live in `vite.config.ts` (no `svelte.config.js`).
- Tailwind CSS 4 through `@tailwindcss/vite`. One stylesheet: `src/routes/layout.css` (`@theme` tokens, `@layer base`, `@layer components`). **No SCSS.**
- Fonts: Fontsource (Libre Caslon Display for headings, Jost for text).
- Hosting: Netlify (`@sveltejs/adapter-netlify`, `netlify.toml`). Content publishes purge the CDN cache; they never trigger deploys.
- Imports use the `#lib/*` alias with file extensions, e.g. `import { slugify } from '#lib/utils/slugify.ts'`.
- Links use `resolve()` from `$app/paths` (enforced by ESLint).

## Commands

| Command                                 | What it does                                                                                           |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `npm run dev`                           | Dev server on http://localhost:5173                                                                    |
| `npm run check`                         | svelte-check type checking                                                                             |
| `npm run lint` / `npm run format`       | Prettier + ESLint                                                                                      |
| `npm run test:unit`                     | Vitest (`src/**/*.test.ts`)                                                                            |
| `npm run test:db`                       | Vitest integration tests against the Neon **dev** branch (guarded)                                     |
| `npm run db:migrate:create -- --name x` | Create a migration (guarded; dev only)                                                                 |
| `npm run db:migrate` / `db:seed`        | Apply migrations / seed on dev (guarded)                                                               |
| `npm run db:status`                     | Show migration status                                                                                  |
| `npm run test:e2e`                      | Playwright against a production build: Chromium, Firefox, WebKit, Pixel 7, iPhone 15 and a 360px phone |

Run `check`, `lint` and both test suites before finishing any phase.

## Database safety rules

- Local development, tests and seeds use the **development** database only.
- **Never delete or reset production data without explicit consent from the project owner.** No `prisma migrate reset`, destructive seeds or table drops against production.
- Production only ever receives `prisma migrate deploy`, run by `scripts/netlify-build.ts` and only when `RUN_PRODUCTION_MIGRATIONS=yes` is set for that deploy after the owner approves.
- `scripts/guard-db.ts` (run by every destructive npm script and by `test:db`) refuses to run when `DATABASE_URL` or `DATABASE_URL_UNPOOLED` points at `PROD_DATABASE_HOST`.
- Database layout: two Neon projects in the developer's own (Neon-managed) organisation, region aws-us-east-2 (next to Netlify's free-plan functions): `effortless-interior-design-prod` and `effortless-interior-design-dev`. Separate projects keep real customer data out of development. Both can be transferred to Holly's Neon organisation at handover.
- Non-interactive environments can't run `prisma migrate dev`: generate SQL with `prisma migrate diff --from-config-datasource --to-schema prisma/schema.prisma --script`, review it, then `prisma migrate deploy` on dev.

## Git workflow

- Each build phase gets its own branch (`feat/phase-N-name`) cut from `main`, merged only after review.
- Never commit secrets (`.env*` except `.env.example`).

## Content rules

- Holly's existing copy is used as written. Changes come only from her approved notes.
- Visible copy written by us avoids em dashes and filler words.

## Interface quality

Follow `.claude/skills/make-interfaces-feel-better` and the awwwards quality bar: visible focus, AA contrast, reduced-motion support, no horizontal overflow, 24px+ tap targets.
