/**
 * schema.org JSON-LD as one linked @graph per page.
 * Site-wide nodes (organisation, website, Holly) come from the (site) layout; each page adds its
 * WebPage, BreadcrumbList and any Service / FAQPage / Blog / BlogPosting / CreativeWork nodes.
 * Every node has an @id and references the others by @id.
 */

export type Node = Record<string, unknown> & { '@type': string | string[]; '@id'?: string };

export const ids = (origin: string) => ({
	organization: `${origin}/#organization`,
	website: `${origin}/#website`,
	holly: `${origin}/#holly`,
	logo: `${origin}/#logo`,
	blog: `${origin}/journal#blog`,
	page: (path: string) => `${origin}${path}#webpage`,
	breadcrumb: (path: string) => `${origin}${path}#breadcrumb`,
	image: (path: string) => `${origin}${path}#primaryimage`,
	service: (path: string) => `${origin}${path}#service`,
	article: (path: string) => `${origin}${path}#article`,
	project: (path: string) => `${origin}${path}#project`,
	faq: (path: string, i: number) => `${origin}${path}#faq-${i + 1}`
});

const ref = (id: string) => ({ '@id': id });

/** Organisation, website and Holly: present on every public page. */
export function siteNodes({
	origin,
	logo,
	email,
	instagram
}: {
	origin: string;
	logo: string;
	email: string;
	instagram?: string | null;
}): Node[] {
	const id = ids(origin);
	const sameAs = instagram ? [instagram] : undefined;
	return [
		{
			'@type': ['Organization', 'ProfessionalService'],
			'@id': id.organization,
			name: 'Effortless Interior Design',
			legalName: 'Effortless Interior Design Ltd',
			description:
				'Thoughtfully layered interiors for those who want their homes to feel relaxed and personal. On site and remote interior design across the UK and USA.',
			url: `${origin}/`,
			email,
			logo: {
				'@type': 'ImageObject',
				'@id': id.logo,
				url: new URL(logo, origin).href,
				caption: 'Effortless Interior Design'
			},
			image: ref(id.logo),
			founder: ref(id.holly),
			employee: ref(id.holly),
			areaServed: [
				{ '@type': 'Country', name: 'United Kingdom' },
				{ '@type': 'Country', name: 'United States' }
			],
			address: {
				'@type': 'PostalAddress',
				streetAddress: '167-169 Great Portland Street, 5th Floor',
				addressLocality: 'London',
				postalCode: 'W1W 5PF',
				addressCountry: 'GB'
			},
			knowsAbout: [
				'Interior design',
				'Layered English interiors',
				'Historic buildings',
				'Remote interior design'
			],
			...(sameAs ? { sameAs } : {})
		},
		{
			'@type': 'WebSite',
			'@id': id.website,
			url: `${origin}/`,
			name: 'Effortless Interior Design',
			inLanguage: 'en-GB',
			publisher: ref(id.organization)
		},
		{
			'@type': 'Person',
			'@id': id.holly,
			name: 'Holly Lomax',
			jobTitle: 'Interior designer and architectural historian',
			worksFor: ref(id.organization),
			alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Cambridge' },
			url: `${origin}/about`,
			...(sameAs ? { sameAs } : {})
		}
	];
}

export type Crumb = { name: string; path: string };

/** WebPage + BreadcrumbList (+ primary ImageObject) for a page. */
export function pageNodes({
	origin,
	path,
	name,
	description,
	type = 'WebPage',
	crumbs = [],
	image,
	mainEntity,
	extra = {}
}: {
	origin: string;
	path: string;
	name: string;
	description?: string | null;
	type?: string | string[];
	crumbs?: Crumb[];
	image?: { src: string; width: number; height: number; alt?: string } | null;
	mainEntity?: string | string[];
	extra?: Record<string, unknown>;
}): Node[] {
	const id = ids(origin);
	const url = `${origin}${path}`;
	const trail: Crumb[] = [{ name: 'Home', path: '/' }, ...crumbs];
	const nodes: Node[] = [
		{
			'@type': type,
			'@id': id.page(path),
			url,
			name,
			...(description ? { description } : {}),
			inLanguage: 'en-GB',
			isPartOf: ref(id.website),
			about: ref(id.organization),
			breadcrumb: ref(id.breadcrumb(path)),
			...(image ? { primaryImageOfPage: ref(id.image(path)) } : {}),
			...(mainEntity ? { mainEntity: [mainEntity].flat().map(ref) } : {}),
			...extra
		},
		{
			'@type': 'BreadcrumbList',
			'@id': id.breadcrumb(path),
			itemListElement: trail.map((crumb, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: crumb.name,
				item: `${origin}${crumb.path}`
			}))
		}
	];
	if (image) {
		nodes.push({
			'@type': 'ImageObject',
			'@id': id.image(path),
			url: image.src,
			contentUrl: image.src,
			width: image.width,
			height: image.height,
			...(image.alt ? { caption: image.alt } : {})
		});
	}
	return nodes;
}

/** A design service with its price offers, provided by the organisation. */
export function serviceNode(
	origin: string,
	path: string,
	{
		name,
		description,
		offers = []
	}: {
		name: string;
		description?: string;
		offers?: { name: string; price: number; description?: string; from?: boolean }[];
	}
): Node {
	const id = ids(origin);
	return {
		'@type': 'Service',
		'@id': id.service(path),
		name,
		serviceType: 'Interior design',
		...(description ? { description } : {}),
		url: `${origin}${path}`,
		provider: { '@id': id.organization },
		areaServed: [
			{ '@type': 'Country', name: 'United Kingdom' },
			{ '@type': 'Country', name: 'United States' }
		],
		...(offers.length
			? {
					offers: offers.map((o) => ({
						'@type': 'Offer',
						name: o.name,
						...(o.description ? { description: o.description } : {}),
						priceCurrency: 'GBP',
						priceSpecification: {
							'@type': 'PriceSpecification',
							...(o.from ? { minPrice: o.price } : { price: o.price }),
							priceCurrency: 'GBP',
							valueAddedTaxIncluded: false
						},
						seller: { '@id': id.organization }
					}))
				}
			: {})
	};
}

/** Question nodes for an FAQPage (answers as plain text). */
export function faqNodes(
	origin: string,
	path: string,
	faqs: { question: string; answer: string }[]
): Node[] {
	const id = ids(origin);
	return faqs.map((f, i) => ({
		'@type': 'Question',
		'@id': id.faq(path, i),
		name: f.question,
		acceptedAnswer: { '@type': 'Answer', text: f.answer }
	}));
}

/** Plain text from Portable Text blocks (for schema descriptions and answers). */
export function blocksToText(blocks: unknown[] | null | undefined): string {
	return (blocks ?? [])
		.map((b) =>
			((b as { children?: { text?: string }[] }).children ?? []).map((c) => c.text ?? '').join('')
		)
		.filter(Boolean)
		.join('\n\n');
}

/** "From £1,695 + VAT" -> { price: 1695, from: true } */
export function parsePrice(
	label: string | null | undefined
): { price: number; from: boolean } | null {
	if (!label) return null;
	const match = label.replace(/,/g, '').match(/£\s*(\d+(?:\.\d+)?)\s*(k)?/i);
	if (!match) return null;
	const price = Number(match[1]) * (match[2] ? 1000 : 1);
	return { price, from: /from|minimum/i.test(label) };
}

/** Serialise JSON-LD safely for a <script> tag. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

/** Wrap nodes in a single linked graph. */
export const graph = (nodes: Node[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
