import { cacheHeaders } from '#lib/server/cache.ts';
import { loadSimplePage } from '#lib/server/sanity/pages.ts';
import {
	blocksToText,
	ids,
	pageNodes,
	parsePrice,
	serviceNode,
	type Node
} from '#lib/structured-data.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ setHeaders, url }) => {
	const page = await loadSimplePage('onSitePage');
	setHeaders(cacheHeaders(['on-site']));
	const path = '/on-site-interior-design';
	const fee = parsePrice(blocksToText(page.pricing));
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
			name: 'On Site Interior Design',
			description: blocksToText(page.intro),
			offers: fee ? [{ name: 'Design fee, single room (guide)', ...fee, from: true }] : []
		})
	];
	return { page, schema };
};
