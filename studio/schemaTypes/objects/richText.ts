import { defineArrayMember, defineType } from 'sanity';

/** Body text used for posts, project stories and page copy. */
export const richText = defineType({
	name: 'richText',
	title: 'Text',
	type: 'array',
	of: [
		defineArrayMember({
			type: 'block',
			styles: [
				{ title: 'Paragraph', value: 'normal' },
				{ title: 'Heading', value: 'h2' },
				{ title: 'Subheading', value: 'h3' },
				{ title: 'Quote', value: 'blockquote' }
			],
			lists: [
				{ title: 'Bullets', value: 'bullet' },
				{ title: 'Numbered', value: 'number' }
			],
			marks: {
				decorators: [
					{ title: 'Bold', value: 'strong' },
					{ title: 'Italic', value: 'em' }
				],
				annotations: [
					{
						name: 'link',
						type: 'object',
						title: 'Link',
						fields: [
							{
								name: 'href',
								type: 'string',
								title: 'URL or /path',
								validation: (r) => r.required()
							}
						]
					}
				]
			}
		}),
		defineArrayMember({ type: 'imageWithAlt' })
	]
});

/** Short text: paragraphs with bold, italic and links only. */
export const simpleText = defineType({
	name: 'simpleText',
	title: 'Text',
	type: 'array',
	of: [
		defineArrayMember({
			type: 'block',
			styles: [{ title: 'Paragraph', value: 'normal' }],
			lists: [{ title: 'Bullets', value: 'bullet' }],
			marks: {
				decorators: [
					{ title: 'Bold', value: 'strong' },
					{ title: 'Italic', value: 'em' }
				],
				annotations: [
					{
						name: 'link',
						type: 'object',
						title: 'Link',
						fields: [{ name: 'href', type: 'string', title: 'URL or /path' }]
					}
				]
			}
		})
	]
});
