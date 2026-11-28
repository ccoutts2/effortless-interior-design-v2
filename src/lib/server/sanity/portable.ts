import { img, sizes } from './load.ts';
import type { SanityImageSource } from './image.ts';

type Block = { _type: string; _key: string; [key: string]: unknown };

/**
 * Replace image blocks inside Portable Text with ready-to-render image sets,
 * so the client renderer never needs the Sanity project id.
 */
export function prepareBlocks(blocks: Block[] | null | undefined) {
	return (blocks ?? []).map((block) =>
		block._type === 'imageWithAlt'
			? {
					_type: 'figure',
					_key: block._key,
					image: img(block as unknown as SanityImageSource, sizes.inline)
				}
			: block
	);
}
