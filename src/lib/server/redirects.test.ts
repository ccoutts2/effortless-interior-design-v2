import { describe, expect, it } from 'vitest';
import { redirectFor } from './redirects.ts';

describe('redirectFor', () => {
	it('maps old pages, with or without a trailing slash', () => {
		expect(redirectFor('/remote-design-1')).toBe('/remote-interior-design');
		expect(redirectFor('/on-site-design-1/')).toBe('/on-site-interior-design');
		expect(redirectFor('/consultations')).toBe('/remote-interior-design');
		expect(redirectFor('/privacy-policy')).toBe('/privacy');
	});
	it('sends the retired shop home', () => {
		expect(redirectFor('/off-the-peg-schemes/kitchen/scheme-1')).toBe('/');
		expect(redirectFor('/shopping/basket')).toBe('/');
	});
	it('leaves current pages alone', () => {
		expect(redirectFor('/about')).toBeNull();
		expect(redirectFor('/')).toBeNull();
	});
});
