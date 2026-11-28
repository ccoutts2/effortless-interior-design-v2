import { error, json } from '@sveltejs/kit';
import { isValidSignature, SIGNATURE_HEADER_NAME } from '@sanity/webhook';
import { purgeCache } from '@netlify/functions';
import { SANITY_REVALIDATE_SECRET } from '$app/env/private';
import { tagsForDocument } from '#lib/server/cache.ts';
import type { RequestHandler } from './$types';

/**
 * Sanity publish webhook. Verifies the HMAC signature, then purges only the affected CDN
 * cache tags. Never triggers a deploy (deploys cost Netlify credits).
 */
export const POST: RequestHandler = async ({ request }) => {
	const signature = request.headers.get(SIGNATURE_HEADER_NAME);
	const body = await request.text();
	if (
		!signature ||
		body.length > 100_000 ||
		!(await isValidSignature(body, signature, SANITY_REVALIDATE_SECRET))
	) {
		error(401, 'Invalid signature');
	}

	let doc: { _type?: string; slug?: string | null };
	try {
		doc = JSON.parse(body);
	} catch {
		error(400, 'Invalid body');
	}

	const tags = tagsForDocument(doc);
	if (process.env.NETLIFY) await purgeCache({ tags });
	return json({ purged: tags });
};
