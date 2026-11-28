import { defineQuery } from 'groq';

/** Image projection: asset id plus dimensions and blur placeholder for layout-stable images. */
export const IMAGE = /* groq */ `{
	asset->{ _id, metadata { dimensions { width, height }, lqip } },
	hotspot,
	crop,
	alt,
	caption
}`;

export const SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
	membershipName,
	calendlyUrl,
	email,
	instagram,
	newsletterHeading,
	footerNote,
	"extraNav": extraNav[]->{ title, "slug": slug.current }
}`);
