import { defineField, defineType } from 'sanity';

export const heroSlide = defineType({
	name: 'heroSlide',
	title: 'Home page slide',
	type: 'document',
	fields: [
		defineField({
			name: 'image',
			title: 'Image',
			type: 'responsiveImage',
			validation: (r) => r.required()
		}),
		defineField({
			name: 'project',
			title: 'Project (optional)',
			type: 'reference',
			to: [{ type: 'project' }]
		}),
		defineField({ name: 'order', title: 'Order', type: 'number' })
	],
	preview: { select: { title: 'image.desktop.alt', media: 'image.desktop' } }
});
