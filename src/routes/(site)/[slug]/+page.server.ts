import { error } from '@sveltejs/kit';
import { cacheHeaders } from '#lib/server/cache.ts';
import type { SanityImageSource } from '#lib/server/sanity/image.ts';
import { fetchContent, img, sizes } from '#lib/server/sanity/load.ts';
import { prepareBlocks } from '#lib/server/sanity/portable.ts';
import { BUILDER_PAGE_QUERY } from '#lib/server/sanity/queries.ts';
import { pageNodes } from '#lib/structured-data.ts';
import type { PageServerLoad } from './$types';

type Section = { _type: string; _key: string; [key: string]: unknown };
type Doc = {
	title: string;
	seo?: { title?: string; description?: string; noIndex?: boolean } | null;
	sections?: Section[];
};

/** Turn each section's images and rich text into render-ready data. */
function prepare(section: Section) {
	const s = { ...section };
	if (s.image)
		s.image = img(
			s.image as SanityImageSource,
			s._type === 'sectionHero' ? sizes.landscape : sizes.portrait
		);
	if (Array.isArray(s.images))
		s.images = (s.images as (SanityImageSource & { _key: string })[]).map((i) => ({
			key: i._key,
			image: img(i, sizes.portrait)
		}));
	if (Array.isArray(s.body)) s.body = prepareBlocks(s.body as never[]);
	if (Array.isArray(s.items) && s._type === 'sectionFaq')
		s.items = (s.items as { _key: string; question: string; answer?: never[] }[]).map((f) => ({
			...f,
			answer: prepareBlocks(f.answer)
		}));
	return s;
}

export const load: PageServerLoad = async ({ params, setHeaders, url }) => {
	const doc = await fetchContent<Doc | null>(BUILDER_PAGE_QUERY, { slug: params.slug });
	if (!doc) error(404, 'Not found');
	setHeaders(cacheHeaders([`page:${params.slug}`]));
	const path = `/${params.slug}`;
	const schema = pageNodes({
		origin: url.origin,
		path,
		name: doc.title,
		description: doc.seo?.description,
		crumbs: [{ name: doc.title, path }]
	});
	return { doc: { ...doc, sections: (doc.sections ?? []).map(prepare) }, schema };
};
