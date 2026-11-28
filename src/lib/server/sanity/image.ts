import { createImageUrlBuilder } from '@sanity/image-url';

/** A Sanity image as returned by our GROQ projections (see queries.ts). */
export type SanityImageSource = {
	asset: {
		_id: string;
		metadata?: { dimensions?: { width: number; height: number }; lqip?: string };
	};
	hotspot?: { x: number; y: number; width: number; height: number };
	crop?: { top: number; bottom: number; left: number; right: number };
	alt?: string;
	caption?: string;
};

/** Ready-to-render image data. Built on the server so the project id stays out of client bundles. */
export type ImageSet = {
	src: string;
	srcset: string;
	width: number;
	height: number;
	alt: string;
	caption?: string;
	lqip?: string;
};

export type ImageOptions = {
	/** Widths in px for the srcset. Capped to protect Sanity bandwidth. */
	widths?: number[];
	/** Width/height ratio to crop to, e.g. 3/4 for portrait. Uses the hotspot. */
	aspect?: number;
	quality?: number;
};

export const MAX_WIDTH = 2400;
const DEFAULT_WIDTHS = [480, 800, 1200, 1600];

export function makeImageSet(
	projectId: string,
	dataset: string,
	image: SanityImageSource | null | undefined,
	{ widths = DEFAULT_WIDTHS, aspect, quality = 75 }: ImageOptions = {}
): ImageSet | null {
	if (!image?.asset?._id) return null;
	const builder = createImageUrlBuilder({ projectId, dataset });
	const dims = image.asset.metadata?.dimensions;
	const ratio = aspect ?? (dims ? dims.width / dims.height : 4 / 3);
	const capped = [...new Set(widths.map((w) => Math.min(w, MAX_WIDTH)))].sort((a, b) => a - b);
	const url = (w: number) => {
		let b = builder.image(image).width(w).quality(quality).auto('format').fit('crop');
		b = b.height(Math.round(w / ratio));
		return b.url();
	};
	const largest = capped[capped.length - 1];
	return {
		src: url(capped[Math.min(1, capped.length - 1)]),
		srcset: capped.map((w) => `${url(w)} ${w}w`).join(', '),
		width: largest,
		height: Math.round(largest / ratio),
		alt: image.alt ?? '',
		caption: image.caption,
		lqip: image.asset.metadata?.lqip
	};
}
