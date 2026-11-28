import 'dotenv/config';
import { randomBytes } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { PrismaNeon } from '@prisma/adapter-neon';
import { createAuth } from '../../src/lib/server/auth-config.ts';
import { checkDestructiveAllowed } from '../../src/lib/server/db-guard.ts';
import { PrismaClient } from '../../src/lib/server/generated/prisma/client.ts';

export const E2E_FILE = 'playwright/.auth/e2e.json';
export const E2E_PREFIX = 'e2e-';

/** Creates a throwaway admin, an enquiry and a subscriber in the DEV database. */
export default async function globalSetup() {
	const guard = checkDestructiveAllowed({ ...process.env, ALLOW_PROD_WRITE: undefined });
	if (!guard.ok) throw new Error(`Refusing to run browser tests: ${guard.reason}`);

	const db = new PrismaClient({
		adapter: new PrismaNeon({ connectionString: process.env.DATABASE_URL ?? '' })
	});
	const auth = createAuth({
		db,
		secret: process.env.BETTER_AUTH_SECRET ?? '',
		baseURL: 'http://localhost:4173'
	});
	const runId = `${E2E_PREFIX}${Date.now()}`;
	const email = `${runId}@example.test`;
	const password = randomBytes(18).toString('base64url');

	// Clear sign-in counters left by earlier runs (dev database only, guarded above).
	await db.rateLimit.deleteMany({ where: { key: { startsWith: 'sign-in:' } } });

	const ctx = await auth.$context;
	const user = await ctx.internalAdapter.createUser(
		{
			email,
			name: 'E2E Admin',
			emailVerified: true
		},
		{ method: 'admin' }
	);
	await db.user.update({ where: { id: user.id }, data: { role: 'admin' } });
	await ctx.internalAdapter.linkAccount({
		userId: user.id,
		providerId: 'credential',
		accountId: user.id,
		password: await ctx.password.hash(password)
	});

	const member = await ctx.internalAdapter.createUser(
		{
			email: `${runId}-member@example.test`,
			name: 'E2E Member',
			emailVerified: true
		},
		{ method: 'admin' }
	);
	await ctx.internalAdapter.linkAccount({
		userId: member.id,
		providerId: 'credential',
		accountId: member.id,
		password: await ctx.password.hash(password)
	});

	const enquiry = await db.enquiry.create({
		data: {
			type: 'onsite',
			name: `${runId} Client`,
			email: `${runId}-client@example.test`,
			budget: '£25k - £50k',
			startDate: 'In the next 3 months',
			message: 'Please help with our sitting room.',
			sourcePage: '/on-site-interior-design'
		}
	});
	await db.subscriber.create({
		data: {
			email: `${runId}-sub@example.test`,
			firstName: '=Formula',
			tags: ['home-schooled-waitlist'],
			source: '/home-schooled'
		}
	});

	mkdirSync('playwright/.auth', { recursive: true });
	writeFileSync(
		E2E_FILE,
		JSON.stringify({
			runId,
			email,
			memberEmail: `${runId}-member@example.test`,
			password,
			enquiryId: enquiry.id
		})
	);
	await db.$disconnect();
}
