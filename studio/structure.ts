import type { StructureResolver } from 'sanity/structure';

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
	S.listItem()
		.title(title)
		.id(type)
		.child(S.document().schemaType(type).documentId(type).title(title));

export const structure: StructureResolver = (S) =>
	S.list()
		.title('Content')
		.items([
			S.listItem()
				.title('Pages')
				.child(
					S.list()
						.title('Pages')
						.items([
							singleton(S, 'homePage', 'Home'),
							singleton(S, 'aboutPage', 'About'),
							singleton(S, 'onSitePage', 'On site design'),
							singleton(S, 'remotePage', 'Remote design'),
							singleton(S, 'membershipPage', 'Membership'),
							singleton(S, 'portfolioPage', 'Portfolio'),
							singleton(S, 'journalPage', 'Journal'),
							singleton(S, 'contactPage', 'Contact'),
							S.divider(),
							S.documentTypeListItem('page').title('Your own pages'),
							S.documentTypeListItem('legalPage').title('Legal pages')
						])
				),
			S.divider(),
			S.documentTypeListItem('post').title('Journal posts'),
			S.documentTypeListItem('project').title('Portfolio projects'),
			S.documentTypeListItem('heroSlide').title('Home page slides'),
			S.documentTypeListItem('testimonial').title('Testimonials'),
			S.documentTypeListItem('pressItem').title('Press'),
			S.divider(),
			singleton(S, 'siteSettings', 'Site settings')
		]);
