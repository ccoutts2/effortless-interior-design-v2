/**
 * Netlify build entry.
 *
 * Production deploys apply pending migrations ONLY when RUN_PRODUCTION_MIGRATIONS=yes is set
 * in the Netlify UI for that deploy. Without it, a production build with pending migrations
 * fails loudly instead of changing the production database without consent.
 * Deploy previews and branch deploys never migrate (they share the dev project).
 */
import { execSync } from 'node:child_process';

const run = (cmd: string) => execSync(cmd, { stdio: 'inherit' });
const context = process.env.CONTEXT ?? 'dev';

run('npx svelte-kit sync');
run('npx prisma generate');

if (context === 'production') {
	let pending = false;
	try {
		execSync('npx prisma migrate status', { stdio: 'pipe' });
	} catch {
		pending = true; // migrate status exits non-zero when migrations are pending or drifted
	}
	if (pending) {
		if (process.env.RUN_PRODUCTION_MIGRATIONS === 'yes') {
			console.log('Applying pending migrations to PRODUCTION (consent flag set).');
			run('npx prisma migrate deploy');
		} else {
			console.error(
				'✖ Pending migrations for PRODUCTION. Not applying without consent. ' +
					'Set RUN_PRODUCTION_MIGRATIONS=yes for this deploy once approved.'
			);
			process.exit(1);
		}
	}
}

run('npx vite build');
