import { defineField, defineType } from 'sanity';

export const post = defineType({
	name: 'post',
	title: 'Journal post',
	type: 'document',
	fields: [
		defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
		defineField({
			name: 'slug',
			title: 'URL',
			type: 'slug',
			options: { source: 'title', maxLength: 96 },
			validation: (r) => r.required()
		}),
		defineField({
			name: 'publishedAt',
			title: 'Published',
			type: 'datetime',
			initialValue: () => new Date().toISOString(),
			validation: (r) => r.required()
		}),
		defineField({
			name: 'category',
			title: 'Category',
			type: 'string',
			options: {
				list: ['Essay', 'Decorating', 'Rooms', 'Colour', 'Pattern', 'Sourcing', 'Working with me']
			}
		}),
		defineField({
			name: 'excerpt',
			title: 'Excerpt',
			type: 'text',
			rows: 3,
			description: 'One or two sentences for the journal list and Google.',
			validation: (r) => r.max(300)
		}),
		defineField({
			name: 'cover',
			title: 'Cover image',
			type: 'imageWithAlt',
			validation: (r) => r.required()
		}),
		defineField({ name: 'body', title: 'Body', type: 'richText' }),
		defineField({
			name: 'substackUrl',
			title: 'Originally published on Substack',
			type: 'url',
			readOnly: true
		}),
		defineField({ name: 'seo', type: 'seo' })
	],
	orderings: [
		{ title: 'Newest first', name: 'newest', by: [{ field: 'publishedAt', direction: 'desc' }] }
	],
	preview: { select: { title: 'title', subtitle: 'publishedAt', media: 'cover' } }
});
