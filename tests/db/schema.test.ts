import { afterAll, describe, expect, it } from 'vitest';
import { runId, testDb } from './client.ts';

const email = (label: string) => `${runId}-${label}@example.test`;

afterAll(async () => {
	await testDb.enquiry.deleteMany({ where: { email: { startsWith: runId } } });
	await testDb.subscriber.deleteMany({ where: { email: { startsWith: runId } } });
	await testDb.rateLimit.deleteMany({ where: { key: { startsWith: runId } } });
	await testDb.$disconnect();
});

describe('dev database schema', () => {
	it('no longer has the shop tables', async () => {
		const rows = await testDb.$queryRaw<{ table_name: string }[]>`
			select table_name::text as table_name from information_schema.tables where table_schema = 'public'`;
		const tables = rows.map((r) => r.table_name);
		for (const gone of ['Product', 'Basket', 'Order', 'RoomType', 'Session', 'User']) {
			expect(tables).not.toContain(gone);
		}
		for (const present of [
			'user',
			'session',
			'account',
			'verification',
			'enquiry',
			'attachment',
			'subscriber',
			'rate_limit'
		]) {
			expect(tables).toContain(present);
		}
	});
});

describe('enquiries', () => {
	it('stores an on-site enquiry with defaults and an attachment', async () => {
		const enquiry = await testDb.enquiry.create({
			data: {
				type: 'onsite',
				name: 'Test Client',
				email: email('onsite'),
				budget: '£25k - £50k',
				startDate: 'In the next 3 months',
				message: 'Two reception rooms in a Victorian terrace.',
				sourcePage: '/on-site-interior-design',
				attachments: {
					create: {
						blobKey: `${runId}/plan.pdf`,
						filename: 'plan.pdf',
						contentType: 'application/pdf',
						size: 1024
					}
				}
			},
			include: { attachments: true }
		});
		expect(enquiry.id).toMatch(/^[0-9a-f-]{36}$/);
		expect(enquiry.status).toBe('new');
		expect(enquiry.emailStatus).toBe('pending');
		expect(enquiry.attachments).toHaveLength(1);
	});

	it('deletes attachments with their enquiry', async () => {
		const enquiry = await testDb.enquiry.create({
			data: {
				type: 'general',
				name: 'Cascade Test',
				email: email('cascade'),
				message: 'Hello',
				sourcePage: '/contact',
				attachments: {
					create: {
						blobKey: `${runId}/photo.jpg`,
						filename: 'photo.jpg',
						contentType: 'image/jpeg',
						size: 2048
					}
				}
			}
		});
		await testDb.enquiry.delete({ where: { id: enquiry.id } });
		expect(await testDb.attachment.count({ where: { enquiryId: enquiry.id } })).toBe(0);
	});
});

describe('subscribers', () => {
	it('keeps one row per email and merges tags on upsert', async () => {
		const address = email('waitlist');
		await testDb.subscriber.create({
			data: { email: address, firstName: 'Ada', tags: ['newsletter'], source: '/' }
		});
		const updated = await testDb.subscriber.upsert({
			where: { email: address },
			create: { email: address, tags: ['home-schooled-waitlist'], source: '/home-schooled' },
			update: { tags: { push: 'home-schooled-waitlist' } }
		});
		expect(updated.tags).toEqual(['newsletter', 'home-schooled-waitlist']);
		expect(updated.mailchimpStatus).toBe('pending');
		await expect(
			testDb.subscriber.create({ data: { email: address, tags: [], source: '/' } })
		).rejects.toThrow();
	});
});

describe('rate limits', () => {
	it('increments a counter for a key', async () => {
		const key = `${runId}:enquiry`;
		const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
		await testDb.rateLimit.create({ data: { key, count: 1, expiresAt } });
		const row = await testDb.rateLimit.update({
			where: { key },
			data: { count: { increment: 1 } }
		});
		expect(row.count).toBe(2);
	});
});
