import { describe, expect, it } from 'vitest';
import { hashIdentifier, limitKey } from './rate-limit.ts';

describe('hashIdentifier', () => {
	it('is stable, salted and does not contain the raw value', () => {
		const a = hashIdentifier('203.0.113.1', 'salt');
		expect(a).toBe(hashIdentifier(' 203.0.113.1 ', 'salt'));
		expect(a).not.toBe(hashIdentifier('203.0.113.1', 'other'));
		expect(a).not.toContain('203');
		expect(a).toHaveLength(32);
	});
	it('normalises email case', () => {
		expect(hashIdentifier('Info@Example.com', 's')).toBe(hashIdentifier('info@example.com', 's'));
	});
});

describe('limitKey', () => {
	it('namespaces by scope and kind', () => {
		expect(limitKey('sign-in', 'ip', '1.2.3.4', 's')).toMatch(/^sign-in:ip:[0-9a-f]{32}$/);
	});
});
