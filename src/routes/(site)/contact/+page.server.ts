import { cacheHeaders } from '#lib/server/cache.ts';
import { loadSimplePage } from '#lib/server/sanity/pages.ts';
import { blocksToText, ids, pageNodes, type Node } from '#lib/structured-data.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ setHeaders, url }) => {
	const page = await loadSimplePage('contactPage');
	setHeaders(cacheHeaders(['contact']));
	const schema: Node[] = pageNodes({
		origin: url.origin,
		path: '/contact',
		name: page.heading,
		type: 'ContactPage',
		description: blocksToText(page.intro),
		crumbs: [{ name: 'Contact', path: '/contact' }],
		mainEntity: ids(url.origin).organization
	});
	return { page, schema };
};
