import { randomBytes } from 'node:crypto';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createAuth } from '../../src/lib/server/auth-config.ts';
import { consume } from '../../src/lib/server/rate-limit.ts';
import { runId, testDb } from './client.ts';

const auth = createAuth({
	db: testDb,
	secret: randomBytes(32).toString('hex'),
	baseURL: 'http://localhost:5173'
});
const email = `${runId}-admin@example.test`;
const password = randomBytes(18).toString('base64url');

beforeAll(async () => {
	const ctx = await auth.$context;
	const user = await ctx.internalAdapter.createUser(
		{
			email,
			name: 'Test Admin',
			emailVerified: true
		},
		{ method: 'admin' }
	);
	await testDb.user.update({ where: { id: user.id }, data: { role: 'admin' } });
	await ctx.internalAdapter.linkAccount({
		userId: user.id,
		providerId: 'credential',
		accountId: user.id,
		password: await ctx.password.hash(password)
	});
});

afterAll(async () => {
	await testDb.user.deleteMany({ where: { email: { startsWith: runId } } });
	await testDb.rateLimit.deleteMany({ where: { key: { startsWith: runId } } });
	await testDb.$disconnect();
});

describe('admin auth', () => {
	it('signs in with the right password and exposes the admin role', async () => {
		const result = await auth.api.signInEmail({ body: { email, password } });
		expect(result.token).toBeTruthy();
		const user = await testDb.user.findUnique({ where: { email } });
		expect(user?.role).toBe('admin');
		expect(result.user.email).toBe(email);
	});

	it('rejects a wrong password', async () => {
		await expect(
			auth.api.signInEmail({ body: { email, password: `${password}x` } })
		).rejects.toThrow();
	});

	it('refuses public sign-up', async () => {
		await expect(
			auth.api.signUpEmail({ body: { email: `${runId}-new@example.test`, password, name: 'Nope' } })
		).rejects.toThrow();
		expect(await testDb.user.count({ where: { email: `${runId}-new@example.test` } })).toBe(0);
	});

	it('stores no plain-text password', async () => {
		const account = await testDb.account.findFirst({ where: { user: { email } } });
		expect(account?.password).toBeTruthy();
		expect(account?.password).not.toContain(password);
	});
});

describe('rate limiter', () => {
	it('allows up to the limit, then blocks, then resets after the window', async () => {
		const key = `${runId}:sign-in:ip:abc`;
		const limit = { max: 3, windowMs: 60_000 };
		const t0 = new Date();
		const results = [];
		for (let i = 0; i < 4; i++) results.push(await consume(testDb, key, limit, t0));
		expect(results.map((r) => r.allowed)).toEqual([true, true, true, false]);
		expect(results[3].retryAfterSeconds).toBeGreaterThan(0);
		const later = new Date(t0.getTime() + 61_000);
		const after = await consume(testDb, key, limit, later);
		expect(after).toMatchObject({ allowed: true, count: 1 });
	});

	it('counts concurrent requests atomically', async () => {
		const key = `${runId}:burst`;
		const results = await Promise.all(
			Array.from({ length: 10 }, () => consume(testDb, key, { max: 5, windowMs: 60_000 }))
		);
		expect(results.filter((r) => r.allowed)).toHaveLength(5);
		expect(Math.max(...results.map((r) => r.count))).toBe(10);
	});
});
