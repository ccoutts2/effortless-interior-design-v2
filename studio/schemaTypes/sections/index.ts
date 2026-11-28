import { defineArrayMember, defineField, defineType } from 'sanity';

const eyebrow = defineField({
	name: 'eyebrow',
	title: 'Small label above (optional)',
	type: 'string'
});
const heading = defineField({ name: 'heading', title: 'Heading', type: 'string' });

export const sectionHero = defineType({
	name: 'sectionHero',
	title: 'Hero',
	type: 'object',
	fields: [
		eyebrow,
		defineField({ ...heading, validation: (r) => r.required() }),
		defineField({ name: 'image', title: 'Image', type: 'imageWithAlt' })
	],
	preview: {
		select: { title: 'heading', media: 'image' },
		prepare: ({ title, media }) => ({ title, subtitle: 'Hero', media })
	}
});

export const sectionText = defineType({
	name: 'sectionText',
	title: 'Text',
	type: 'object',
	fields: [eyebrow, heading, defineField({ name: 'body', title: 'Text', type: 'richText' })],
	preview: {
		select: { title: 'heading' },
		prepare: ({ title }) => ({ title: title || 'Text', subtitle: 'Text' })
	}
});

export const sectionTextImage = defineType({
	name: 'sectionTextImage',
	title: 'Text with image',
	type: 'object',
	fields: [
		eyebrow,
		heading,
		defineField({ name: 'body', title: 'Text', type: 'simpleText' }),
		defineField({
			name: 'image',
			title: 'Image',
			type: 'imageWithAlt',
			validation: (r) => r.required()
		}),
		defineField({
			name: 'imageSide',
			title: 'Image side',
			type: 'string',
			options: { list: ['left', 'right'], layout: 'radio' },
			initialValue: 'right'
		}),
		defineField({ name: 'link', title: 'Button (optional)', type: 'link' })
	],
	preview: {
		select: { title: 'heading', media: 'image' },
		prepare: ({ title, media }) => ({
			title: title || 'Text with image',
			subtitle: 'Text with image',
			media
		})
	}
});

export const sectionImageGrid = defineType({
	name: 'sectionImageGrid',
	title: 'Image grid',
	type: 'object',
	fields: [
		heading,
		defineField({
			name: 'images',
			title: 'Images',
			type: 'array',
			of: [defineArrayMember({ type: 'imageWithAlt' })],
			options: { layout: 'grid' },
			validation: (r) => r.min(2).max(9)
		})
	],
	preview: {
		select: { title: 'heading', media: 'images.0' },
		prepare: ({ title, media }) => ({ title: title || 'Image grid', subtitle: 'Image grid', media })
	}
});

export const sectionQuote = defineType({
	name: 'sectionQuote',
	title: 'Quote',
	type: 'object',
	fields: [
		defineField({
			name: 'quote',
			title: 'Quote',
			type: 'text',
			rows: 4,
			validation: (r) => r.required()
		}),
		defineField({ name: 'attribution', title: 'Attribution', type: 'string' })
	],
	preview: { select: { title: 'quote' }, prepare: ({ title }) => ({ title, subtitle: 'Quote' }) }
});

export const sectionTestimonials = defineType({
	name: 'sectionTestimonials',
	title: 'Testimonials',
	type: 'object',
	fields: [
		heading,
		defineField({
			name: 'items',
			title: 'Testimonials (empty = all)',
			type: 'array',
			of: [defineArrayMember({ type: 'reference', to: [{ type: 'testimonial' }] })]
		})
	],
	preview: { prepare: () => ({ title: 'Testimonials' }) }
});

export const sectionCta = defineType({
	name: 'sectionCta',
	title: 'Call to action',
	type: 'object',
	fields: [
		defineField({ ...heading, validation: (r) => r.required() }),
		defineField({ name: 'body', title: 'Text', type: 'simpleText' }),
		defineField({ name: 'link', title: 'Button', type: 'link', validation: (r) => r.required() }),
		defineField({ name: 'image', title: 'Image (optional)', type: 'imageWithAlt' })
	],
	preview: {
		select: { title: 'heading' },
		prepare: ({ title }) => ({ title, subtitle: 'Call to action' })
	}
});

export const sectionFaq = defineType({
	name: 'sectionFaq',
	title: 'Questions and answers',
	type: 'object',
	fields: [
		heading,
		defineField({
			name: 'items',
			title: 'Questions',
			type: 'array',
			of: [
				defineArrayMember({
					type: 'object',
					name: 'faq',
					fields: [
						defineField({ name: 'question', type: 'string', validation: (r) => r.required() }),
						defineField({ name: 'answer', type: 'simpleText' })
					],
					preview: { select: { title: 'question' } }
				})
			]
		})
	],
	preview: {
		select: { title: 'heading' },
		prepare: ({ title }) => ({ title: title || 'Questions and answers', subtitle: 'FAQ' })
	}
});

export const sectionNewsletter = defineType({
	name: 'sectionNewsletter',
	title: 'Newsletter sign-up',
	type: 'object',
	fields: [
		defineField({ ...heading, description: 'Leave empty to use the default from Site settings.' })
	],
	preview: { prepare: () => ({ title: 'Newsletter sign-up' }) }
});

export const sections = [
	sectionHero,
	sectionText,
	sectionTextImage,
	sectionImageGrid,
	sectionQuote,
	sectionTestimonials,
	sectionCta,
	sectionFaq,
	sectionNewsletter
];
