/** Image projection: asset id plus dimensions and blur placeholder for layout-stable images. */
export const IMAGE = /* groq */ `{
	asset->{ _id, metadata { dimensions { width, height }, lqip } },
	hotspot,
	crop,
	alt,
	caption
}`;

export const SETTINGS_QUERY = `*[_id == "siteSettings"][0]{
	membershipName,
	calendlyUrl,
	email,
	instagram,
	newsletterHeading,
	footerNote,
	"extraNav": extraNav[]->{ title, "slug": slug.current }
}`;

const SEO = /* groq */ `seo{ title, description, noIndex, image${IMAGE} }`;
const LINK = /* groq */ `{ label, href }`;

export const HOME_QUERY = `{
	"page": *[_id == "homePage"][0]{
		eyebrow, tagline, intro, introLink${LINK}, portrait${IMAGE},
		servicesHeading, services[]{ _key, title, label, lead, body, link${LINK}, image${IMAGE} },
		portfolioHeading, projectLinkLabel,
		"featured": featuredProjects[]->{ title, "slug": slug.current, location, hidden, cover${IMAGE} },
		testimonialsHeading, pressHeading,
		ctaHeading, ctaText, ctaLink${LINK}, ctaImage${IMAGE},
		${SEO}
	},
	"slides": *[_type == "heroSlide"] | order(order asc){
		_id,
		"desktop": image.desktop${IMAGE},
		"mobile": image.mobile${IMAGE},
		"project": project->{ title, "slug": slug.current }
	},
	"testimonials": *[_type == "testimonial"] | order(order asc){ _id, headline, quote, name, location, service },
	"press": *[_type == "pressItem"] | order(order asc){ _id, publication, url, logo${IMAGE} }
}`;

export const SIMPLE_PAGE_QUERY = `*[_id == $id][0]{
	eyebrow, heading, intro, body, image${IMAGE},
	pricing, formHeading, formIntro,
	stepsHeading, steps[]{ _key, title, body },
	tradeHeading, tradeText,
	tiersHeading, tiers[]{ _key, name, price, summary, features, highlight }, tiersNote, callLabel,
	faqs[]{ _key, question, answer, linkLabel },
	onSitePromoHeading, onSitePromoText, onSitePromoLink${LINK},
	status, features[]{ _key, title, body }, waitlistLabel, waitlistNote,
	${SEO}
}`;

export const TESTIMONIALS_QUERY = `*[_type == "testimonial" && ($service == null || service == $service)] | order(order asc){ _id, headline, quote, name, location, service }`;

export const PORTFOLIO_QUERY = `{
	"page": *[_id == "portfolioPage"][0]{ eyebrow, heading, intro, ${SEO} },
	"projects": *[_type == "project" && hidden != true] | order(order asc){ title, "slug": slug.current, location, rooms, cover${IMAGE} }
}`;

export const PROJECT_QUERY = `*[_type == "project" && slug.current == $slug && hidden != true][0]{
	title, "slug": slug.current, location, rooms, service, summary, story,
	cover${IMAGE}, lead${IMAGE}, gallery[]{ _key, ...${IMAGE} },
	${SEO},
	"more": *[_type == "project" && hidden != true && slug.current != $slug] | order(order asc)[0...2]{ title, "slug": slug.current, location, cover${IMAGE} }
}`;

export const JOURNAL_QUERY = `{
	"page": *[_id == "journalPage"][0]{ eyebrow, heading, intro, ${SEO} },
	"posts": *[_type == "post" && defined(slug.current)] | order(publishedAt desc){ title, "slug": slug.current, publishedAt, category, excerpt, cover${IMAGE} }
}`;

export const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]{
	title, "slug": slug.current, publishedAt, category, excerpt, cover${IMAGE},
	body[]{ ..., _type == "imageWithAlt" => ${IMAGE} },
	${SEO},
	"more": *[_type == "post" && slug.current != $slug] | order(publishedAt desc)[0...2]{ title, "slug": slug.current, publishedAt, cover${IMAGE} }
}`;

export const LEGAL_QUERY = `*[_type == "legalPage" && slug.current == $slug][0]{ title, updatedAt, body, ${SEO} }`;

export const BUILDER_PAGE_QUERY = `*[_type == "page" && slug.current == $slug][0]{
	title, ${SEO},
	sections[]{
		...,
		_type == "sectionHero" => { image${IMAGE} },
		_type == "sectionTextImage" => { image${IMAGE}, link${LINK} },
		_type == "sectionImageGrid" => { images[]{ _key, ...${IMAGE} } },
		_type == "sectionCta" => { image${IMAGE}, link${LINK} },
		_type == "sectionTestimonials" => { "items": select(count(items) > 0 => items[]->{ _id, headline, quote, name, location }, *[_type == "testimonial"] | order(order asc){ _id, headline, quote, name, location }) }
	}
}`;
