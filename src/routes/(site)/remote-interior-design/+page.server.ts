import { cacheHeaders } from '#lib/server/cache.ts';
import { loadSimplePage, loadTestimonials } from '#lib/server/sanity/pages.ts';
import {
	blocksToText,
	faqNodes,
	ids,
	pageNodes,
	parsePrice,
	serviceNode,
	type Node
} from '#lib/structured-data.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ setHeaders, url }) => {
	const [page, testimonials] = await Promise.all([
		loadSimplePage('remotePage'),
		loadTestimonials('Remote Design client')
	]);
	setHeaders(cacheHeaders(['remote', 'testimonials']));
	const path = '/remote-interior-design';
	const id = ids(url.origin);
	const faqs = page.faqs.map((f) => ({ question: f.question, answer: blocksToText(f.answer) }));
	const schema: Node[] = [
		...pageNodes({
			origin: url.origin,
			path,
			name: page.heading,
			type: faqs.length ? ['WebPage', 'FAQPage'] : 'WebPage',
			description: blocksToText(page.intro).split('\n\n')[0],
			crumbs: [{ name: page.heading, path }],
			image: page.image,
			mainEntity: [id.service(path), ...faqs.map((_, i) => id.faq(path, i))]
		}),
		serviceNode(url.origin, path, {
			name: 'Remote Interior Design',
			description: blocksToText(page.intro).split('\n\n')[1],
			offers: (page.tiers ?? []).flatMap((t) => {
				const price = parsePrice(t.price);
				return price ? [{ name: t.name, description: t.summary, ...price }] : [];
			})
		}),
		...faqNodes(url.origin, path, faqs)
	];
	return { page, testimonials, schema };
};
