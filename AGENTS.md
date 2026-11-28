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

## Admin area and auth

- Better Auth (`#lib/server/auth-config.ts` factory, `#lib/server/auth.ts` instance) with email and password. **Public sign-up is disabled**; only emails in `ADMIN_EMAILS` (Holly and the developer) can be admins, created with `npm run admin:create` (run it yourself; it asks for the password in the terminal).
- Better Auth's HTTP endpoints (`/api/auth/*`) are deliberately **not mounted**. Sign-in is the form action in `src/routes/(auth)/sign-in`, which checks Turnstile, then the database rate limiter (`#lib/server/rate-limit.ts`), then the password.
- `src/hooks.server.ts` looks up a session only for `/admin` and `/sign-in` (public pages never hit the database), requires `role === 'admin'` for `/admin/*`, and sends `X-Robots-Tag: noindex` and `Cache-Control: private, no-store` on private paths.
- `resolve()` needs full route ids including groups, e.g. `resolve('/(admin)/admin/enquiries')`.
- Browser tests create a throwaway admin, enquiry and subscriber in the dev database (`tests/e2e/global-setup.ts`) and delete them afterwards. They raise `SIGN_IN_MAX_ATTEMPTS` for the test server only.
- After a failing test is fixed, rerun only the failed tests (`npx playwright test --last-failed`) unless the fix affects others; run the full suite once at the end of each phase.

## Content (Sanity)

- Project `0lcys4od`; datasets `production` (Netlify) and `development` (local and tests). Studio: `studio/` (separate React app), deployed to https://effortless.sanity.studio with `cd studio && npx sanity deploy`.
- The site reads published content server-side only (`#lib/server/sanity/client.ts`); image URLs and srcsets are built on the server (`#lib/server/sanity/image.ts`) so the project id never reaches browsers.
- Public pages send `cacheHeaders(tags)` (`#lib/server/cache.ts`). Sanity's publish webhook hits `/api/revalidate`, which checks the signature and purges only the affected tags. Content changes never trigger a deploy.
- Launch content: `npm run content:migrate -- --dataset development --replace` (dev) or `--dataset production` (create-only; never overwrites Studio edits). Photos come from `MIGRATE_IMAGE_DIR` and are never committed.
- `npm run test:content` checks Holly's requested changes are in the development dataset. See `docs/CONTENT-NOTES.md` for items awaiting her sign-off.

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

## Styling rules

- Every button and clickable control shows `cursor: pointer` (set globally in `layout.css` because Tailwind 4 removed it). Keep it for any new interactive element.
