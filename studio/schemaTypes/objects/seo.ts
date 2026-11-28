import { defineField, defineType } from 'sanity';

export const seo = defineType({
	name: 'seo',
	title: 'SEO and sharing',
	type: 'object',
	options: { collapsible: true, collapsed: true },
	fields: [
		defineField({
			name: 'title',
			title: 'Page title',
			type: 'string',
			description: 'Shown in Google and browser tabs. About 50–60 characters.',
			validation: (r) => r.max(70)
		}),
		defineField({
			name: 'description',
			title: 'Description',
			type: 'text',
			rows: 3,
			description: 'Shown under the title in Google. About 150 characters.',
			validation: (r) => r.max(170)
		}),
		defineField({
			name: 'image',
			title: 'Sharing image',
			type: 'imageWithAlt',
			description: 'Shown when the page is shared on WhatsApp, Facebook, etc.'
		}),
		defineField({
			name: 'noIndex',
			title: 'Hide from search engines',
			type: 'boolean',
			initialValue: false
		})
	]
});
