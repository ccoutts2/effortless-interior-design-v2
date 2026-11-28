import { defineArrayMember, defineField, defineType } from 'sanity';

export const project = defineType({
	name: 'project',
	title: 'Portfolio project',
	type: 'document',
	fields: [
		defineField({
			name: 'title',
			title: 'Title',
			type: 'string',
			description: 'e.g. East London Apartment',
			validation: (r) => r.required()
		}),
		defineField({
			name: 'slug',
			title: 'URL',
			type: 'slug',
			options: { source: 'title', maxLength: 80 },
			validation: (r) => r.required()
		}),
		defineField({
			name: 'hidden',
			title: 'Hide from the site',
			type: 'boolean',
			initialValue: false,
			description: 'Use while a project is waiting for photos.'
		}),
		defineField({ name: 'location', title: 'Location', type: 'string' }),
		defineField({
			name: 'rooms',
			title: 'Rooms',
			type: 'string',
			description: 'e.g. Hall, bedroom, sitting room'
		}),
		defineField({
			name: 'service',
			title: 'Service',
			type: 'string',
			options: { list: ['On site', 'Remote', 'Own home'] }
		}),
		defineField({
			name: 'cover',
			title: 'Cover (portrait)',
			type: 'imageWithAlt',
			description: 'Used on the home page and portfolio grid.',
			validation: (r) => r.required()
		}),
		defineField({ name: 'lead', title: 'Lead image (landscape)', type: 'imageWithAlt' }),
		defineField({ name: 'summary', title: 'Summary', type: 'text', rows: 3 }),
		defineField({ name: 'story', title: 'Story', type: 'richText' }),
		defineField({
			name: 'gallery',
			title: 'Gallery',
			type: 'array',
			of: [defineArrayMember({ type: 'imageWithAlt' })],
			options: { layout: 'grid' }
		}),
		defineField({
			name: 'order',
			title: 'Order',
			type: 'number',
			description: 'Lower numbers appear first.'
		}),
		defineField({ name: 'seo', type: 'seo' })
	],
	orderings: [{ title: 'Order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
	preview: {
		select: { title: 'title', subtitle: 'location', media: 'cover', hidden: 'hidden' },
		prepare: ({ title, subtitle, media, hidden }) => ({
			title: hidden ? `${title} (hidden)` : title,
			subtitle,
			media
		})
	}
});
