/**
 * CDN caching for public pages on Netlify. Pages are cached until a Sanity publish purges
 * their tags, so repeat visits (and bots) are served from the CDN without running a function
 * or querying Sanity. Browsers always revalidate so publishes show up immediately.
 */
export const ONE_YEAR = 60 * 60 * 24 * 365;

export function cacheHeaders(tags: string[]): Record<string, string> {
	const unique = [...new Set(['site', ...tags])];
	return {
		'Cache-Control': 'public, max-age=0, must-revalidate',
		'Netlify-CDN-Cache-Control': `public, durable, s-maxage=${ONE_YEAR}, stale-while-revalidate=${ONE_YEAR}`,
		'Netlify-Cache-Tag': unique.join(',')
	};
}

/** Which cache tags to purge when a Sanity document of this type changes. */
export function tagsForDocument(doc: { _type?: string; slug?: string | null }): string[] {
	const type = doc._type ?? '';
	switch (type) {
		case 'post':
			return ['journal', ...(doc.slug ? [`post:${doc.slug}`] : []), 'home'];
		case 'project':
			return ['portfolio', ...(doc.slug ? [`project:${doc.slug}`] : []), 'home'];
		case 'page':
			return doc.slug ? [`page:${doc.slug}`] : ['site'];
		case 'legalPage':
			return doc.slug ? [`legal:${doc.slug}`] : ['site'];
		case 'testimonial':
		case 'pressItem':
		case 'heroSlide':
		case 'homePage':
			return ['home', ...(type === 'testimonial' ? ['testimonials'] : [])];
		case 'aboutPage':
			return ['about'];
		case 'onSitePage':
			return ['on-site'];
		case 'remotePage':
			return ['remote'];
		case 'membershipPage':
			return ['membership'];
		case 'contactPage':
			return ['contact'];
		case 'journalPage':
			return ['journal'];
		case 'portfolioPage':
			return ['portfolio'];
		default:
			// siteSettings (nav, footer, membership name) and anything unknown: purge everything.
			return ['site'];
	}
}
