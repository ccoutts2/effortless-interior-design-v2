import { cacheHeaders } from '#lib/server/cache.ts';
import type { SanityImageSource } from '#lib/server/sanity/image.ts';
import { fetchContent, img, sizes } from '#lib/server/sanity/load.ts';
import { PORTFOLIO_QUERY } from '#lib/server/sanity/queries.ts';
import { ids, pageNodes, type Node } from '#lib/structured-data.ts';
import type { PageServerLoad } from './$types';

type Data = {
	page: {
		eyebrow?: string;
		heading?: string;
		seo?: { title?: string; description?: string };
	} | null;
	projects: {
		title: string;
		slug: string;
		location?: string;
		rooms?: string;
		cover?: SanityImageSource;
	}[];
};

export const load: PageServerLoad = async ({ setHeaders, url }) => {
	const data = await fetchContent<Data>(PORTFOLIO_QUERY);
	setHeaders(cacheHeaders(['portfolio']));
	const id = ids(url.origin);
	const schema: Node[] = [
		...pageNodes({
			origin: url.origin,
			path: '/portfolio',
			name: data.page?.heading ?? 'Portfolio',
			type: 'CollectionPage',
			crumbs: [{ name: 'Portfolio', path: '/portfolio' }],
			extra: { hasPart: data.projects.map((p) => ({ '@id': id.project(`/portfolio/${p.slug}`) })) }
		}),
		...data.projects.map((p) => ({
			'@type': 'CreativeWork',
			'@id': id.project(`/portfolio/${p.slug}`),
			name: p.title,
			url: `${url.origin}/portfolio/${p.slug}`,
			creator: { '@id': id.holly }
		}))
	];
	return {
		schema,
		page: data.page,
		projects: data.projects.map((p) => ({ ...p, cover: img(p.cover, sizes.portrait) }))
	};
};
