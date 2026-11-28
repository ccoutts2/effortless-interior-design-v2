import { defineField, defineType } from 'sanity';

/** A call to action: either an internal page or an external URL. */
export const link = defineType({
	name: 'link',
	title: 'Link',
	type: 'object',
	fields: [
		defineField({ name: 'label', title: 'Label', type: 'string', validation: (r) => r.required() }),
		defineField({
			name: 'href',
			title: 'Where it goes',
			type: 'string',
			description: 'A site path such as /contact, or a full URL such as https://calendly.com/…',
			validation: (r) =>
				r
					.required()
					.custom((value) =>
						!value ||
						value.startsWith('/') ||
						/^https?:\/\//.test(value) ||
						value.startsWith('mailto:')
							? true
							: 'Start with / for a page on this site, or https:// for another site'
					)
		})
	]
});
