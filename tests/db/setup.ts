import 'dotenv/config';
import { checkDestructiveAllowed } from '../../src/lib/server/db-guard.ts';

// Database tests write and delete rows, so they must never run against production.
const guard = checkDestructiveAllowed({ ...process.env, ALLOW_PROD_WRITE: undefined });
if (!guard.ok) throw new Error(`Refusing to run database tests: ${guard.reason}`);
