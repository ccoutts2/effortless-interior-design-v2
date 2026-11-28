import 'dotenv/config';
import { encodeSignatureHeader, SIGNATURE_HEADER_NAME } from '@sanity/webhook';
import { expect, test } from '@playwright/test';

// API-only checks: run once (in Chromium) rather than in every browser.
test.beforeEach(() => {
	test.skip(test.info().project.name !== 'chromium', 'API checks run once, in Chromium');
});

test.describe('Sanity publish webhook', () => {
	const body = JSON.stringify({ _type: 'post', slug: 'one-room-at-a-time' });

	test('rejects unsigned requests', async ({ request }) => {
		const res = await request.post('/api/revalidate', {
			data: body,
			headers: { 'content-type': 'application/json' }
		});
		expect(res.status()).toBe(401);
	});

	test('rejects a wrong signature', async ({ request }) => {
		const signature = await encodeSignatureHeader(body, Date.now(), 'not-the-secret');
		const res = await request.post('/api/revalidate', {
			data: body,
			headers: { 'content-type': 'application/json', [SIGNATURE_HEADER_NAME]: signature }
		});
		expect(res.status()).toBe(401);
	});

	test('accepts a signed request and reports the purged tags', async ({ request }) => {
		const signature = await encodeSignatureHeader(
			body,
			Date.now(),
			process.env.SANITY_REVALIDATE_SECRET ?? ''
		);
		const res = await request.post('/api/revalidate', {
			data: body,
			headers: { 'content-type': 'application/json', [SIGNATURE_HEADER_NAME]: signature }
		});
		expect(res.status()).toBe(200);
		expect((await res.json()).purged).toEqual(['journal', 'post:one-room-at-a-time', 'home']);
	});
});
