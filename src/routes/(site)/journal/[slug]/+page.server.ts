import { error } from '@sveltejs/kit';
import { cacheHeaders } from '#lib/server/cache.ts';
import type { SanityImageSource } from '#lib/server/sanity/image.ts';
import { fetchContent, img, sizes } from '#lib/server/sanity/load.ts';
import { prepareBlocks } from '#lib/server/sanity/portable.ts';
import { POST_QUERY } from '#lib/server/sanity/queries.ts';
import { ids, pageNodes, type Node } from '#lib/structured-data.ts';
import type { PageServerLoad } from './$types';

type Post = {
	title: string;
	slug: string;
	publishedAt: string;
	category?: string;
	excerpt?: string;
	cover?: SanityImageSource;
	body?: never[];
	seo?: { title?: string; description?: string } | null;
	more: { title: string; slug: string; publishedAt: string; cover?: SanityImageSource }[];
};

export const load: PageServerLoad = async ({ params, setHeaders, url }) => {
	const p = await fetchContent<Post | null>(POST_QUERY, { slug: params.slug });
	if (!p) error(404, 'Post not found');
	setHeaders(cacheHeaders(['journal', `post:${params.slug}`]));
	const path = `/journal/${p.slug}`;
	const id = ids(url.origin);
	const share = img(p.cover, { widths: [1200], aspect: 1200 / 630 });
	const schema: Node[] = [
		...pageNodes({
			origin: url.origin,
			path,
			name: p.title,
			description: p.excerpt,
			crumbs: [
				{ name: 'Journal', path: '/journal' },
				{ name: p.title, path }
			],
			image: share,
			mainEntity: id.article(path)
		}),
		{
			'@type': 'BlogPosting',
			'@id': id.article(path),
			headline: p.title,
			...(p.excerpt ? { description: p.excerpt } : {}),
			datePublished: p.publishedAt,
			inLanguage: 'en-GB',
			...(p.category ? { articleSection: p.category } : {}),
			author: { '@id': id.holly },
			publisher: { '@id': id.organization },
			image: { '@id': id.image(path) },
			isPartOf: { '@id': id.blog },
			mainEntityOfPage: { '@id': id.page(path) }
		},
		{
			'@type': 'Blog',
			'@id': id.blog,
			name: 'Journal',
			url: `${url.origin}/journal`,
			publisher: { '@id': id.organization }
		}
	];
	return {
		schema,
		post: {
			...p,
			cover: img(p.cover, sizes.landscape),
			body: prepareBlocks(p.body),
			more: p.more.map((m) => ({
				...m,
				cover: img(m.cover, { widths: [480, 800], aspect: 4 / 3 })
			})),
			ogImage: img(p.cover, { widths: [1200], aspect: 1200 / 630 })?.src ?? null
		}
	};
};
