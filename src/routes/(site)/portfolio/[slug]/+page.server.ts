import { error } from '@sveltejs/kit';
import { cacheHeaders } from '#lib/server/cache.ts';
import type { SanityImageSource } from '#lib/server/sanity/image.ts';
import { fetchContent, img, sizes } from '#lib/server/sanity/load.ts';
import { prepareBlocks } from '#lib/server/sanity/portable.ts';
import { PROJECT_QUERY } from '#lib/server/sanity/queries.ts';
import { ids, pageNodes, type Node } from '#lib/structured-data.ts';
import type { PageServerLoad } from './$types';

type Project = {
	title: string;
	slug: string;
	location?: string;
	rooms?: string;
	service?: string;
	summary?: string;
	story?: never[];
	cover?: SanityImageSource;
	lead?: SanityImageSource;
	gallery?: (SanityImageSource & { _key: string })[];
	seo?: { title?: string; description?: string } | null;
	more: { title: string; slug: string; location?: string; cover?: SanityImageSource }[];
};

export const load: PageServerLoad = async ({ params, setHeaders, url }) => {
	const p = await fetchContent<Project | null>(PROJECT_QUERY, { slug: params.slug });
	if (!p) error(404, 'Project not found');
	setHeaders(cacheHeaders(['portfolio', `project:${params.slug}`]));
	const path = `/portfolio/${p.slug}`;
	const id = ids(url.origin);
	const cover = img(p.cover, { widths: [1200], aspect: 1200 / 630 });
	const schema: Node[] = [
		...pageNodes({
			origin: url.origin,
			path,
			name: p.title,
			description: p.summary,
			crumbs: [
				{ name: 'Portfolio', path: '/portfolio' },
				{ name: p.title, path }
			],
			image: cover,
			mainEntity: id.project(path)
		}),
		{
			'@type': 'CreativeWork',
			'@id': id.project(path),
			name: p.title,
			...(p.summary ? { description: p.summary } : {}),
			...(p.location ? { locationCreated: { '@type': 'Place', name: p.location } } : {}),
			creator: { '@id': id.holly },
			publisher: { '@id': id.organization },
			image: { '@id': id.image(path) },
			mainEntityOfPage: { '@id': id.page(path) }
		}
	];
	return {
		schema,
		project: {
			...p,
			lead: img(p.lead ?? p.cover, p.lead ? sizes.landscape : sizes.portrait),
			story: prepareBlocks(p.story),
			gallery: (p.gallery ?? [])
				.map((g) => ({ key: g._key, image: img(g, { widths: [480, 800, 1200, 1600] })! }))
				.filter((g) => g.image),
			more: p.more.map((m) => ({ ...m, cover: img(m.cover, sizes.portrait) })),
			ogImage: img(p.cover, { widths: [1200], aspect: 1200 / 630 })?.src ?? null
		}
	};
};
