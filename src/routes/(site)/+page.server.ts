import { error } from '@sveltejs/kit';
import { cacheHeaders } from '#lib/server/cache.ts';
import { prepareBlocks } from '#lib/server/sanity/portable.ts';
import type { SanityImageSource } from '#lib/server/sanity/image.ts';
import { fetchContent, img, sizes } from '#lib/server/sanity/load.ts';
import { HOME_QUERY } from '#lib/server/sanity/queries.ts';
import { ids, pageNodes, type Node } from '#lib/structured-data.ts';
import type { PageServerLoad } from './$types';

type Link = { label: string; href: string } | null;
type Home = {
	page: {
		eyebrow?: string;
		tagline: string;
		intro?: never[];
		introLink?: Link;
		portrait?: SanityImageSource;
		servicesHeading?: string;
		services?: {
			_key: string;
			title: string;
			label?: string;
			lead?: string;
			body?: string;
			link?: Link;
			image?: SanityImageSource;
		}[];
		portfolioHeading?: string;
		projectLinkLabel?: string;
		featured?: ({
			title: string;
			slug: string;
			location?: string;
			hidden?: boolean;
			cover?: SanityImageSource;
		} | null)[];
		testimonialsHeading?: string;
		pressHeading?: string;
		ctaHeading?: string;
		ctaText?: never[];
		ctaLink?: Link;
		ctaImage?: SanityImageSource;
		seo?: { title?: string; description?: string };
	} | null;
	slides: {
		_id: string;
		desktop: SanityImageSource;
		mobile?: SanityImageSource;
		project?: { title: string };
	}[];
	testimonials: {
		_id: string;
		headline?: string;
		quote: string;
		name: string;
		location?: string;
		service?: string;
	}[];
	press: { _id: string; publication: string; url?: string; logo?: SanityImageSource }[];
};

export const load: PageServerLoad = async ({ setHeaders, url }) => {
	const data = await fetchContent<Home>(HOME_QUERY);
	if (!data.page) error(404, 'Not found');
	setHeaders(cacheHeaders(['home', 'testimonials']));
	const p = data.page;

	const heroImage = img(data.slides[0]?.desktop, { widths: [1200], aspect: 1200 / 630 });
	const schema: Node[] = pageNodes({
		origin: url.origin,
		path: '/',
		name: p.seo?.title ?? 'Effortless Interior Design',
		description: p.seo?.description ?? p.tagline,
		image: heroImage,
		mainEntity: ids(url.origin).organization
	});

	return {
		schema,
		ogImage: heroImage?.src ?? null,
		seo: p.seo ?? null,
		slides: data.slides
			.map((s) => ({
				id: s._id,
				desktop: img(s.desktop, sizes.hero)!,
				mobile: img(s.mobile ?? s.desktop, sizes.heroMobile),
				label: s.desktop.alt ?? s.project?.title ?? 'A room by Holly'
			}))
			.filter((s) => s.desktop),
		eyebrow: p.eyebrow ?? null,
		tagline: p.tagline,
		intro: prepareBlocks(p.intro),
		introLink: p.introLink ?? null,
		portrait: img(p.portrait, sizes.portrait),
		servicesHeading: p.servicesHeading ?? 'Design Services',
		services: (p.services ?? []).map((s) => ({ ...s, image: img(s.image, sizes.portrait) })),
		portfolioHeading: p.portfolioHeading ?? 'Portfolio',
		projectLinkLabel: p.projectLinkLabel ?? 'view project',
		featured: (p.featured ?? [])
			.filter((f): f is NonNullable<typeof f> => !!f && !f.hidden && !!f.slug)
			.map((f) => ({
				title: f.title,
				slug: f.slug,
				location: f.location,
				cover: img(f.cover, sizes.portrait)
			})),
		testimonialsHeading: p.testimonialsHeading ?? null,
		testimonials: data.testimonials,
		pressHeading: p.pressHeading ?? null,
		press: data.press.map((x) => ({ ...x, logo: img(x.logo, sizes.logo) })),
		cta: {
			heading: p.ctaHeading ?? null,
			text: prepareBlocks(p.ctaText),
			link: p.ctaLink ?? null,
			image: img(p.ctaImage, sizes.portrait)
		}
	};
};
