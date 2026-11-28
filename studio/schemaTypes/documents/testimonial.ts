import { defineField, defineType } from 'sanity';

export const testimonial = defineType({
	name: 'testimonial',
	title: 'Testimonial',
	type: 'document',
	fields: [
		defineField({
			name: 'headline',
			title: 'Headline',
			type: 'string',
			description: 'Optional first line shown large.'
		}),
		defineField({
			name: 'quote',
			title: 'Quote',
			type: 'text',
			rows: 6,
			validation: (r) => r.required()
		}),
		defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
		defineField({ name: 'location', title: 'Location', type: 'string' }),
		defineField({
			name: 'service',
			title: 'Service',
			type: 'string',
			options: { list: ['Remote Design client', 'On Site Design client'] }
		}),
		defineField({ name: 'order', title: 'Order', type: 'number' })
	],
	preview: { select: { title: 'name', subtitle: 'location' } }
});
