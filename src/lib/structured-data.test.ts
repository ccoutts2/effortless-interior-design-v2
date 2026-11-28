import { describe, expect, it } from 'vitest';
import {
	blocksToText,
	faqNodes,
	graph,
	ids,
	jsonLd,
	pageNodes,
	parsePrice,
	serviceNode,
	siteNodes
} from './structured-data.ts';

const origin = 'https://effortlessinteriordesign.com';
const id = ids(origin);

describe('site nodes', () => {
	const nodes = siteNodes({
		origin,
		logo: '/logo.svg',
		email: 'info@effortlessinteriordesign.com',
		instagram: 'https://instagram.com/x'
	});
	it('links organisation, website and Holly by @id', () => {
		const [org, site, holly] = nodes;
		expect(org['@id']).toBe(id.organization);
		expect(org.founder).toEqual({ '@id': id.holly });
		expect(site.publisher).toEqual({ '@id': id.organization });
		expect(holly.worksFor).toEqual({ '@id': id.organization });
	});
});

describe('page nodes', () => {
	it('links the page to the website, organisation, breadcrumb and image', () => {
		const [page, crumbs, image] = pageNodes({
			origin,
			path: '/journal/one-room',
			name: 'One Room',
			type: 'WebPage',
			crumbs: [
				{ name: 'Journal', path: '/journal' },
				{ name: 'One Room', path: '/journal/one-room' }
			],
			image: { src: 'https://cdn/x.jpg', width: 1200, height: 800 },
			mainEntity: id.article('/journal/one-room')
		});
		expect(page).toMatchObject({
			'@id': id.page('/journal/one-room'),
			isPartOf: { '@id': id.website },
			about: { '@id': id.organization },
			breadcrumb: { '@id': id.breadcrumb('/journal/one-room') },
			primaryImageOfPage: { '@id': id.image('/journal/one-room') },
			mainEntity: [{ '@id': id.article('/journal/one-room') }]
		});
		expect((crumbs.itemListElement as unknown[]).length).toBe(3);
		expect(image['@type']).toBe('ImageObject');
	});
});

describe('service, faq and helpers', () => {
	it('builds GBP offers from price labels', () => {
		expect(parsePrice('From £1,695 + VAT')).toEqual({ price: 1695, from: true });
		expect(parsePrice('£2,495 + VAT')).toEqual({ price: 2495, from: false });
		expect(parsePrice('the minimum design fee for a single room is £5k + VAT.')).toEqual({
			price: 5000,
			from: true
		});
		const s = serviceNode(origin, '/remote-interior-design', {
			name: 'Remote',
			offers: [{ name: 'Foundations', price: 1695, from: true }]
		});
		expect(s.provider).toEqual({ '@id': id.organization });
		expect(JSON.stringify(s)).toContain('"minPrice":1695');
	});
	it('makes linked questions with plain-text answers', () => {
		const [q] = faqNodes(origin, '/remote-interior-design', [{ question: 'Q?', answer: 'A.' }]);
		expect(q).toMatchObject({ '@type': 'Question', name: 'Q?', acceptedAnswer: { text: 'A.' } });
		expect(blocksToText([{ children: [{ text: 'One' }] }, { children: [{ text: 'Two' }] }])).toBe(
			'One\n\nTwo'
		);
	});
	it('serialises safely', () => {
		expect(jsonLd(graph([{ '@type': 'Thing', name: '</script>' }]))).not.toContain('</script>');
	});
});
