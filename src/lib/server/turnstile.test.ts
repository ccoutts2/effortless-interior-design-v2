import { describe, expect, it, vi } from 'vitest';
import { verifyTurnstile } from './turnstile.ts';

const json = (data: unknown, status = 200) =>
	vi.fn(async () => new Response(JSON.stringify(data), { status })) as unknown as typeof fetch;

describe('verifyTurnstile', () => {
	it('rejects a missing token without calling Cloudflare', async () => {
		const fetchFn = json({ success: true });
		expect((await verifyTurnstile(null, 'secret', undefined, fetchFn)).success).toBe(false);
		expect(fetchFn).not.toHaveBeenCalled();
	});

	it('passes a valid token and sends the secret and IP', async () => {
		const fetchFn = json({ success: true });
		const result = await verifyTurnstile('token', 'secret', '203.0.113.1', fetchFn);
		expect(result.success).toBe(true);
		const body = (fetchFn as unknown as ReturnType<typeof vi.fn>).mock.calls[0][1]
			.body as URLSearchParams;
		expect(body.get('secret')).toBe('secret');
		expect(body.get('remoteip')).toBe('203.0.113.1');
	});

	it('fails on an invalid token, an HTTP error or a network error', async () => {
		expect(
			(
				await verifyTurnstile(
					't',
					's',
					undefined,
					json({ success: false, 'error-codes': ['invalid-input-response'] })
				)
			).errors
		).toEqual(['invalid-input-response']);
		expect((await verifyTurnstile('t', 's', undefined, json({}, 500))).success).toBe(false);
		const broken = vi.fn(async () => {
			throw new Error('offline');
		}) as unknown as typeof fetch;
		expect((await verifyTurnstile('t', 's', undefined, broken)).errors).toEqual(['network-error']);
	});
});
