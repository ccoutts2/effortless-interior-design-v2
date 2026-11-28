/**
 * Runs before any destructive database command (migrate dev/reset, seed).
 * Exits non-zero when the configured database is production.
 */
import 'dotenv/config';
import { checkDestructiveAllowed, hostOf } from '../src/lib/server/db-guard.ts';

const result = checkDestructiveAllowed(process.env);
if (!result.ok) {
	console.error(`\n✖ Database guard: ${result.reason}\n`);
	process.exit(1);
}
console.log(
	`✔ Database guard: using ${hostOf(process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL)}`
);
