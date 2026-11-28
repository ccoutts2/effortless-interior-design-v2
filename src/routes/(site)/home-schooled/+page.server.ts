import { cacheHeaders } from '#lib/server/cache.ts';
import { loadSimplePage } from '#lib/server/sanity/pages.ts';
import { blocksToText, ids, pageNodes, serviceNode, type Node } from '#lib/structured-data.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ setHeaders, url }) => {
	const page = await loadSimplePage('membershipPage');
	setHeaders(cacheHeaders(['membership']));
	const path = '/home-schooled';
	const schema: Node[] = [
		...pageNodes({
			origin: url.origin,
			path,
			name: page.heading,
			description: blocksToText(page.intro),
			crumbs: [{ name: page.heading, path }],
			image: page.image,
			mainEntity: ids(url.origin).service(path)
		}),
		serviceNode(url.origin, path, {
			name: `${page.heading}: monthly interior design membership`,
			description: blocksToText(page.intro)
		})
	];
	return { page, schema };
};
