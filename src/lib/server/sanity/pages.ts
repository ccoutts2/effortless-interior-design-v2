import { error } from '@sveltejs/kit';
import type { SanityImageSource } from './image.ts';
import { fetchContent, img, sizes } from './load.ts';
import { prepareBlocks } from './portable.ts';
import { SIMPLE_PAGE_QUERY, TESTIMONIALS_QUERY } from './queries.ts';

type Blocks = never[] | undefined;
type Link = { label: string; href: string } | null;

export type SimplePageDoc = {
	eyebrow?: string;
	heading: string;
	intro?: Blocks;
	body?: Blocks;
	image?: SanityImageSource;
	pricing?: Blocks;
	formHeading?: string;
	formIntro?: Blocks;
	stepsHeading?: string;
	steps?: { _key: string; title: string; body?: Blocks }[];
	tradeHeading?: string;
	tradeText?: Blocks;
	tiersHeading?: string;
	tiers?: {
		_key: string;
		name: string;
		price?: string;
		summary?: string;
		features?: string[];
		highlight?: boolean;
	}[];
	tiersNote?: string;
	callLabel?: string;
	faqs?: { _key: string; question: string; answer?: Blocks; linkLabel?: string }[];
	onSitePromoHeading?: string;
	onSitePromoText?: Blocks;
	onSitePromoLink?: Link;
	status?: string;
	features?: { _key: string; title: string; body: string }[];
	waitlistLabel?: string;
	waitlistNote?: string;
	seo?: { title?: string; description?: string; noIndex?: boolean } | null;
};

/** Load one of the fixed page singletons with images and rich text ready to render. */
export async function loadSimplePage(id: string, imageSize: keyof typeof sizes = 'portrait') {
	const doc = await fetchContent<SimplePageDoc | null>(SIMPLE_PAGE_QUERY, { id });
	if (!doc) error(404, 'Not found');
	return {
		...doc,
		image: img(doc.image, sizes[imageSize]),
		intro: prepareBlocks(doc.intro),
		body: prepareBlocks(doc.body),
		pricing: prepareBlocks(doc.pricing),
		formIntro: prepareBlocks(doc.formIntro),
		tradeText: prepareBlocks(doc.tradeText),
		onSitePromoText: prepareBlocks(doc.onSitePromoText),
		steps: (doc.steps ?? []).map((s) => ({ ...s, body: prepareBlocks(s.body) })),
		faqs: (doc.faqs ?? []).map((f) => ({ ...f, answer: prepareBlocks(f.answer) })),
		seo: doc.seo ?? null
	};
}

export type Testimonial = {
	_id: string;
	headline?: string;
	quote: string;
	name: string;
	location?: string;
	service?: string;
};

export const loadTestimonials = (service: string | null = null) =>
	fetchContent<Testimonial[]>(TESTIMONIALS_QUERY, { service });
