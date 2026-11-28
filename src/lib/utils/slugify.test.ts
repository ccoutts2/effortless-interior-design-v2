import { describe, expect, it } from 'vitest';
import { slugify } from './slugify.ts';

describe('slugify', () => {
	it('lowercases and hyphenates words', () => {
		expect(slugify('East London Apartment')).toBe('east-london-apartment');
	});

	it('spells out ampersands', () => {
		expect(slugify('Hampshire Arts & Crafts House')).toBe('hampshire-arts-and-crafts-house');
	});

	it('strips accents, punctuation and stray hyphens', () => {
		expect(slugify("  Holly's Café — notes!  ")).toBe('hollys-cafe-notes');
	});
});
