import { cacheHeaders } from '#lib/server/cache.ts';
import { loadLegal } from '#lib/server/sanity/legal.ts';
import { pageNodes } from '#lib/structured-data.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ setHeaders, url }) => {
	const doc = await loadLegal('privacy');
	setHeaders(cacheHeaders(['legal:privacy']));
	const schema = pageNodes({
		origin: url.origin,
		path: '/privacy',
		name: doc.title,
		crumbs: [{ name: doc.title, path: '/privacy' }]
	});
	return { doc, schema };
};
