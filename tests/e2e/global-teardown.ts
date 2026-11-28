import 'dotenv/config';
import { readFileSync, rmSync } from 'node:fs';
import { PrismaNeon } from '@prisma/adapter-neon';
import { PrismaClient } from '../../src/lib/server/generated/prisma/client.ts';
import { E2E_FILE, E2E_PREFIX } from './global-setup.ts';

/** Removes every row the browser tests created (all prefixed "e2e-"). */
export default async function globalTeardown() {
	const db = new PrismaClient({
		adapter: new PrismaNeon({ connectionString: process.env.DATABASE_URL ?? '' })
	});
	await db.user.deleteMany({ where: { email: { startsWith: E2E_PREFIX } } });
	await db.enquiry.deleteMany({ where: { email: { startsWith: E2E_PREFIX } } });
	await db.subscriber.deleteMany({ where: { email: { startsWith: E2E_PREFIX } } });
	// Tests sign in many times from localhost; clear the counters so a real sign-in on
	// localhost isn't locked out afterwards (dev database only).
	await db.rateLimit.deleteMany({ where: { key: { startsWith: 'sign-in:' } } });
	await db.$disconnect();
	try {
		JSON.parse(readFileSync(E2E_FILE, 'utf8'));
		rmSync(E2E_FILE);
	} catch {
		/* nothing to remove */
	}
}
