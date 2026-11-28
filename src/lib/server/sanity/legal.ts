import { error } from '@sveltejs/kit';
import { fetchContent } from './load.ts';
import { prepareBlocks } from './portable.ts';
import { LEGAL_QUERY } from './queries.ts';

type Legal = {
	title: string;
	updatedAt?: string;
	body?: never[];
	seo?: { title?: string; description?: string } | null;
};

/** Legal pages are published by Holly in Sanity; until then they 404. */
export async function loadLegal(slug: 'terms' | 'privacy') {
	const doc = await fetchContent<Legal | null>(LEGAL_QUERY, { slug });
	if (!doc) error(404, 'Not found');
	return { ...doc, body: prepareBlocks(doc.body) };
}
