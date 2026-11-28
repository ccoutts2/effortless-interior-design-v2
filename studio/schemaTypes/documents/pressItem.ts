import { defineField, defineType } from 'sanity';

export const pressItem = defineType({
	name: 'pressItem',
	title: 'Press feature',
	type: 'document',
	fields: [
		defineField({
			name: 'publication',
			title: 'Publication',
			type: 'string',
			validation: (r) => r.required()
		}),
		defineField({ name: 'logo', title: 'Logo (transparent PNG or SVG)', type: 'imageWithAlt' }),
		defineField({ name: 'url', title: 'Article link', type: 'url' }),
		defineField({ name: 'order', title: 'Order', type: 'number' })
	],
	preview: { select: { title: 'publication', media: 'logo' } }
});
