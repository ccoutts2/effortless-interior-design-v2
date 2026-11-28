import { defineArrayMember, defineField, defineType } from 'sanity';

/** Page builder: Holly stacks approved sections to create new pages. */
export const page = defineType({
	name: 'page',
	title: 'Page (page builder)',
	type: 'document',
	fields: [
		defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
		defineField({
			name: 'slug',
			title: 'URL',
			type: 'slug',
			options: { source: 'title', maxLength: 80 },
			validation: (r) =>
				r.required().custom((slug) => {
					const reserved = [
						'admin',
						'api',
						'sign-in',
						'journal',
						'portfolio',
						'about',
						'contact',
						'home-schooled',
						'on-site-interior-design',
						'remote-interior-design',
						'terms',
						'privacy'
					];
					return slug?.current && reserved.includes(slug.current)
						? 'This URL is already used by a built-in page'
						: true;
				})
		}),
		defineField({
			name: 'sections',
			title: 'Sections',
			type: 'array',
			of: [
				defineArrayMember({ type: 'sectionHero' }),
				defineArrayMember({ type: 'sectionText' }),
				defineArrayMember({ type: 'sectionTextImage' }),
				defineArrayMember({ type: 'sectionImageGrid' }),
				defineArrayMember({ type: 'sectionQuote' }),
				defineArrayMember({ type: 'sectionTestimonials' }),
				defineArrayMember({ type: 'sectionCta' }),
				defineArrayMember({ type: 'sectionFaq' }),
				defineArrayMember({ type: 'sectionNewsletter' })
			]
		}),
		defineField({ name: 'seo', type: 'seo' })
	],
	preview: {
		select: { title: 'title', slug: 'slug.current' },
		prepare: ({ title, slug }) => ({ title, subtitle: slug ? `/${slug}` : '' })
	}
});
