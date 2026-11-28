import { SANITY_DATASET, SANITY_PROJECT_ID } from '$app/env/private';
import { sanity } from './client.ts';
import { makeImageSet, type ImageOptions, type ImageSet, type SanityImageSource } from './image.ts';

/** Fetch published content. Throws on network errors so SvelteKit shows the error page. */
export function fetchContent<T>(query: string, params: Record<string, unknown> = {}): Promise<T> {
	return sanity.fetch<T>(query, params);
}

/** Build a ready-to-render image set on the server (keeps the project id out of the client). */
export function img(
	image: SanityImageSource | null | undefined,
	options?: ImageOptions
): ImageSet | null {
	return makeImageSet(SANITY_PROJECT_ID, SANITY_DATASET, image, options);
}

/** Common widths for each layout role, capped to protect Sanity bandwidth. */
export const sizes = {
	hero: { widths: [800, 1280, 1920, 2400] },
	heroMobile: { widths: [480, 720, 1080], aspect: 3 / 4 },
	portrait: { widths: [400, 640, 960, 1280], aspect: 3 / 4 },
	landscape: { widths: [640, 960, 1440, 1920], aspect: 3 / 2 },
	square: { widths: [400, 800], aspect: 1 },
	inline: { widths: [640, 960, 1440] },
	logo: { widths: [240, 480] }
} satisfies Record<string, ImageOptions>;
