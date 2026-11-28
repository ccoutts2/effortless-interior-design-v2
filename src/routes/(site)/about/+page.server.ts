import { cacheHeaders } from '#lib/server/cache.ts';
import { loadSimplePage } from '#lib/server/sanity/pages.ts';
import { blocksToText, ids, pageNodes, type Node } from '#lib/structured-data.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ setHeaders, url }) => {
	const page = await loadSimplePage('aboutPage');
	setHeaders(cacheHeaders(['about']));
	const schema: Node[] = pageNodes({
		origin: url.origin,
		path: '/about',
		name: page.heading,
		type: 'AboutPage',
		description: blocksToText(page.intro),
		crumbs: [{ name: 'About', path: '/about' }],
		image: page.image,
		mainEntity: ids(url.origin).holly
	});
	return { page, schema };
};
