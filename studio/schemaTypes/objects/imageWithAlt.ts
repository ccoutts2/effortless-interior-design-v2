import { defineField, defineType } from 'sanity';

/** Every photo on the site: focal point (hotspot), required alt text, optional caption. */
export const imageWithAlt = defineType({
	name: 'imageWithAlt',
	title: 'Image',
	type: 'image',
	options: { hotspot: true },
	fields: [
		defineField({
			name: 'alt',
			title: 'Alt text',
			type: 'string',
			description: 'Describe the photo for people using screen readers and for search engines.',
			validation: (rule) => rule.required().max(200)
		}),
		defineField({ name: 'caption', title: 'Caption', type: 'string' })
	]
});

/** Hero slide image pair: landscape for desktop, optional portrait crop for phones. */
export const responsiveImage = defineType({
	name: 'responsiveImage',
	title: 'Responsive image',
	type: 'object',
	fields: [
		defineField({
			name: 'desktop',
			title: 'Desktop (landscape)',
			type: 'imageWithAlt',
			validation: (r) => r.required()
		}),
		defineField({
			name: 'mobile',
			title: 'Phone (portrait, optional)',
			type: 'imageWithAlt',
			description: 'Leave empty to crop the desktop image around its focal point.'
		})
	]
});
