import { defineField, defineType } from 'sanity';

export const legalPage = defineType({
	name: 'legalPage',
	title: 'Legal page',
	type: 'document',
	fields: [
		defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
		defineField({
			name: 'slug',
			title: 'URL',
			type: 'slug',
			options: { source: 'title' },
			validation: (r) => r.required()
		}),
		defineField({ name: 'updatedAt', title: 'Last updated', type: 'date' }),
		defineField({ name: 'body', title: 'Body', type: 'richText' }),
		defineField({ name: 'seo', type: 'seo' })
	]
});
