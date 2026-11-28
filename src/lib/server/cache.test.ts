import { describe, expect, it } from 'vitest';
import { cacheHeaders, tagsForDocument } from './cache.ts';

describe('cacheHeaders', () => {
	it('caches on the CDN, revalidates in browsers and always tags "site"', () => {
		const h = cacheHeaders(['home', 'home']);
		expect(h['Cache-Control']).toBe('public, max-age=0, must-revalidate');
		expect(h['Netlify-CDN-Cache-Control']).toContain('durable');
		expect(h['Netlify-Cache-Tag']).toBe('site,home');
	});
});

describe('tagsForDocument', () => {
	it('purges a post, the journal and home', () => {
		expect(tagsForDocument({ _type: 'post', slug: 'one-room' })).toEqual([
			'journal',
			'post:one-room',
			'home'
		]);
	});
	it('purges everything for site settings', () => {
		expect(tagsForDocument({ _type: 'siteSettings' })).toEqual(['site']);
	});
	it('purges builder pages by slug', () => {
		expect(tagsForDocument({ _type: 'page', slug: 'press' })).toEqual(['page:press']);
	});
});
