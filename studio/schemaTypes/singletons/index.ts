import { defineArrayMember, defineField, defineType } from 'sanity';

const seoField = defineField({ name: 'seo', title: 'SEO and sharing', type: 'seo', group: 'seo' });
const groups = [
	{ name: 'content', title: 'Content', default: true },
	{ name: 'seo', title: 'SEO' }
];
const g = <T extends object>(f: T) => ({ ...f, group: 'content' });

export const siteSettings = defineType({
	name: 'siteSettings',
	title: 'Site settings',
	type: 'document',
	fields: [
		defineField({
			name: 'membershipName',
			title: 'Membership name',
			type: 'string',
			initialValue: 'Home Schooled',
			description: 'Used in the menu, footer and membership page.'
		}),
		defineField({ name: 'calendlyUrl', title: 'Calendly link (remote design call)', type: 'url' }),
		defineField({
			name: 'email',
			title: 'Contact email',
			type: 'string',
			initialValue: 'info@effortlessinteriordesign.com'
		}),
		defineField({ name: 'instagram', title: 'Instagram URL', type: 'url' }),
		defineField({ name: 'newsletterHeading', title: 'Newsletter heading', type: 'string' }),
		defineField({ name: 'footerNote', title: 'Footer note', type: 'string' }),
		defineField({
			name: 'extraNav',
			title: 'Extra footer links (page builder pages)',
			type: 'array',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'page' }] })]
		}),
		defineField({ name: 'seo', title: 'Default SEO', type: 'seo' })
	],
	preview: { prepare: () => ({ title: 'Site settings' }) }
});

const serviceCard = defineArrayMember({
	type: 'object',
	name: 'serviceCard',
	fields: [
		defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
		defineField({ name: 'label', title: 'Small label (price or status)', type: 'string' }),
		defineField({ name: 'lead', title: 'Lead line', type: 'string' }),
		defineField({ name: 'body', title: 'Text', type: 'text', rows: 4 }),
		defineField({ name: 'image', title: 'Image', type: 'imageWithAlt' }),
		defineField({ name: 'link', title: 'Link', type: 'link' })
	],
	preview: { select: { title: 'title', subtitle: 'label', media: 'image' } }
});

export const homePage = defineType({
	name: 'homePage',
	title: 'Home page',
	type: 'document',
	groups,
	fields: [
		g(defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' })),
		g(defineField({ name: 'portrait', title: 'Portrait of Holly', type: 'imageWithAlt' })),
		g(
			defineField({
				name: 'tagline',
				title: 'Tagline (main heading)',
				type: 'string',
				validation: (r) => r.required()
			})
		),
		g(defineField({ name: 'intro', title: 'Welcome text', type: 'simpleText' })),
		g(defineField({ name: 'introLink', title: 'Welcome link', type: 'link' })),
		g(defineField({ name: 'servicesHeading', title: 'Services heading', type: 'string' })),
		g(
			defineField({
				name: 'services',
				title: 'Service cards',
				type: 'array',
				of: [serviceCard],
				validation: (r) => r.max(3)
			})
		),
		g(defineField({ name: 'portfolioHeading', title: 'Portfolio heading', type: 'string' })),
		g(
			defineField({
				name: 'featuredProjects',
				title: 'Featured projects',
				type: 'array',
				of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })],
				validation: (r) => r.max(3)
			})
		),
		g(
			defineField({
				name: 'projectLinkLabel',
				title: 'Project link label',
				type: 'string',
				initialValue: 'view project'
			})
		),
		g(defineField({ name: 'testimonialsHeading', title: 'Testimonials heading', type: 'string' })),
		g(defineField({ name: 'pressHeading', title: 'Press heading', type: 'string' })),
		g(defineField({ name: 'ctaHeading', title: 'Contact heading', type: 'string' })),
		g(defineField({ name: 'ctaText', title: 'Contact text', type: 'simpleText' })),
		g(defineField({ name: 'ctaLink', title: 'Contact button', type: 'link' })),
		g(defineField({ name: 'ctaImage', title: 'Contact image', type: 'imageWithAlt' })),
		seoField
	],
	preview: { prepare: () => ({ title: 'Home page' }) }
});

/** Shared shape for the simpler fixed pages. */
const simplePage = (name: string, title: string, extra: ReturnType<typeof defineField>[] = []) =>
	defineType({
		name,
		title,
		type: 'document',
		groups,
		fields: [
			g(defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' })),
			g(
				defineField({
					name: 'heading',
					title: 'Heading',
					type: 'string',
					validation: (r) => r.required()
				})
			),
			g(defineField({ name: 'image', title: 'Main image', type: 'imageWithAlt' })),
			g(defineField({ name: 'intro', title: 'Intro', type: 'simpleText' })),
			g(defineField({ name: 'body', title: 'Body', type: 'richText' })),
			...extra.map(g),
			seoField
		],
		preview: { prepare: () => ({ title }) }
	});

const step = defineArrayMember({
	type: 'object',
	name: 'step',
	fields: [
		defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
		defineField({ name: 'body', type: 'simpleText' })
	],
	preview: { select: { title: 'title' } }
});

const tier = defineArrayMember({
	type: 'object',
	name: 'tier',
	fields: [
		defineField({
			name: 'name',
			title: 'Tier name',
			type: 'string',
			validation: (r) => r.required()
		}),
		defineField({
			name: 'price',
			title: 'Price',
			type: 'string',
			description: 'e.g. From £1,695 + VAT'
		}),
		defineField({ name: 'summary', title: 'Summary', type: 'text', rows: 3 }),
		defineField({
			name: 'features',
			title: 'Included',
			type: 'array',
			of: [defineArrayMember({ type: 'string' })]
		}),
		defineField({
			name: 'highlight',
			title: 'Highlight this tier',
			type: 'boolean',
			initialValue: false
		})
	],
	preview: { select: { title: 'name', subtitle: 'price' } }
});

const feature = defineArrayMember({
	type: 'object',
	name: 'feature',
	fields: [
		defineField({ name: 'title', type: 'string' }),
		defineField({ name: 'body', type: 'text', rows: 2 })
	],
	preview: { select: { title: 'title' } }
});

export const aboutPage = simplePage('aboutPage', 'About page');
export const onSitePage = simplePage('onSitePage', 'On site design page', [
	defineField({ name: 'pricing', title: 'Pricing text', type: 'simpleText' }),
	defineField({ name: 'formHeading', title: 'Enquiry form heading', type: 'string' }),
	defineField({ name: 'formIntro', title: 'Enquiry form intro', type: 'simpleText' })
]);
export const remotePage = simplePage('remotePage', 'Remote design page', [
	defineField({ name: 'stepsHeading', title: 'Steps heading', type: 'string' }),
	defineField({ name: 'steps', title: 'Steps', type: 'array', of: [step] }),
	defineField({ name: 'tradeHeading', title: 'Trade discounts heading', type: 'string' }),
	defineField({ name: 'tradeText', title: 'Trade discounts text', type: 'simpleText' }),
	defineField({ name: 'tiersHeading', title: 'Tiers heading', type: 'string' }),
	defineField({
		name: 'tiers',
		title: 'Tiers',
		type: 'array',
		of: [tier],
		validation: (r) => r.max(3)
	}),
	defineField({ name: 'tiersNote', title: 'Note under tiers', type: 'string' }),
	defineField({
		name: 'callLabel',
		title: 'Call button label',
		type: 'string',
		initialValue: 'Book an introductory call'
	}),
	defineField({
		name: 'faqs',
		title: 'Questions',
		type: 'array',
		of: [
			defineArrayMember({
				type: 'object',
				name: 'faq',
				fields: [
					defineField({ name: 'question', type: 'string' }),
					defineField({ name: 'answer', type: 'simpleText' }),
					defineField({ name: 'linkLabel', title: 'Link label (optional)', type: 'string' })
				],
				preview: { select: { title: 'question' } }
			})
		]
	}),
	defineField({ name: 'onSitePromoHeading', title: 'On site promo heading', type: 'string' }),
	defineField({ name: 'onSitePromoText', title: 'On site promo text', type: 'simpleText' }),
	defineField({ name: 'onSitePromoLink', title: 'On site promo link', type: 'link' })
]);
export const membershipPage = simplePage('membershipPage', 'Membership page', [
	defineField({
		name: 'status',
		title: 'Status line',
		type: 'string',
		description: 'e.g. MONTHLY MASTERCLASS AND Q&A. COMING SOON'
	}),
	defineField({ name: 'features', title: 'What members get', type: 'array', of: [feature] }),
	defineField({
		name: 'waitlistLabel',
		title: 'Waitlist button',
		type: 'string',
		initialValue: 'Join the waitlist'
	}),
	defineField({ name: 'waitlistNote', title: 'Note under the form', type: 'string' })
]);
export const contactPage = simplePage('contactPage', 'Contact page');
export const journalPage = simplePage('journalPage', 'Journal page');
export const portfolioPage = simplePage('portfolioPage', 'Portfolio page');

export const singletons = [
	siteSettings,
	homePage,
	aboutPage,
	onSitePage,
	remotePage,
	membershipPage,
	contactPage,
	journalPage,
	portfolioPage
];
export const singletonTypes = new Set(singletons.map((s) => s.name));
