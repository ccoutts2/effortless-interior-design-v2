import { describe, expect, it } from 'vitest';
import { isAdminPath, isPrivatePath, parseAdminEmails, safeNext } from './admin.ts';

describe('parseAdminEmails', () => {
	it('splits, trims and lowercases', () => {
		expect(parseAdminEmails(' Info@Example.com, b@x.com ,')).toEqual([
			'info@example.com',
			'b@x.com'
		]);
	});
	it('handles empty values', () => {
		expect(parseAdminEmails(undefined)).toEqual([]);
	});
});

describe('paths', () => {
	it('recognises admin paths only', () => {
		expect(isAdminPath('/admin')).toBe(true);
		expect(isAdminPath('/admin/enquiries')).toBe(true);
		expect(isAdminPath('/administrator')).toBe(false);
	});
	it('marks sign-in and api as private', () => {
		expect(isPrivatePath('/sign-in')).toBe(true);
		expect(isPrivatePath('/api/subscribe')).toBe(true);
		expect(isPrivatePath('/journal')).toBe(false);
	});
});

describe('safeNext', () => {
	it('keeps admin paths', () => {
		expect(safeNext('/admin/enquiries?status=new')).toBe('/admin/enquiries?status=new');
	});
	it('rejects external or non-admin targets', () => {
		expect(safeNext('https://evil.test')).toBe('/admin');
		expect(safeNext('//evil.test')).toBe('/admin');
		expect(safeNext('/journal')).toBe('/admin');
		expect(safeNext(null)).toBe('/admin');
	});
});
