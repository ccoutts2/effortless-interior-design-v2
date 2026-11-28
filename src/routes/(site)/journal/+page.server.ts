import { cacheHeaders } from '#lib/server/cache.ts';
import type { SanityImageSource } from '#lib/server/sanity/image.ts';
import { fetchContent, img } from '#lib/server/sanity/load.ts';
import { JOURNAL_QUERY } from '#lib/server/sanity/queries.ts';
import { ids, pageNodes, type Node } from '#lib/structured-data.ts';
import type { PageServerLoad } from './$types';

type Data = {
	page: {
		eyebrow?: string;
		heading?: string;
		seo?: { title?: string; description?: string };
	} | null;
	posts: {
		title: string;
		slug: string;
		publishedAt: string;
		category?: string;
		excerpt?: string;
		cover?: SanityImageSource;
	}[];
};

export const load: PageServerLoad = async ({ setHeaders, url }) => {
	const data = await fetchContent<Data>(JOURNAL_QUERY);
	setHeaders(cacheHeaders(['journal']));
	const id = ids(url.origin);
	const schema: Node[] = [
		...pageNodes({
			origin: url.origin,
			path: '/journal',
			name: data.page?.heading ?? 'Journal',
			type: 'CollectionPage',
			crumbs: [{ name: 'Journal', path: '/journal' }],
			mainEntity: id.blog
		}),
		{
			'@type': 'Blog',
			'@id': id.blog,
			name: data.page?.heading ?? 'Journal',
			url: `${url.origin}/journal`,
			inLanguage: 'en-GB',
			author: { '@id': id.holly },
			publisher: { '@id': id.organization },
			isPartOf: { '@id': id.website },
			blogPost: data.posts.map((p) => ({ '@id': id.article(`/journal/${p.slug}`) }))
		},
		...data.posts.map((p) => ({
			'@type': 'BlogPosting',
			'@id': id.article(`/journal/${p.slug}`),
			headline: p.title,
			url: `${url.origin}/journal/${p.slug}`,
			datePublished: p.publishedAt,
			author: { '@id': id.holly },
			isPartOf: { '@id': id.blog }
		}))
	];
	return {
		schema,
		page: data.page,
		posts: data.posts.map((p) => ({
			...p,
			cover: img(p.cover, { widths: [480, 800, 1200], aspect: 4 / 3 })
		}))
	};
};
