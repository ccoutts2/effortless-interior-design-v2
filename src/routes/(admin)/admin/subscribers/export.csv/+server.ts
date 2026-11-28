import { toCsv } from '#lib/server/csv.ts';
import { db } from '#lib/server/db.ts';
import type { RequestHandler } from './$types';

// Admin-only: the guard in hooks.server.ts covers every /admin path.
export const GET: RequestHandler = async ({ url }) => {
	const tag = url.searchParams.get('tag')?.slice(0, 64) || null;
	const rows = await db.subscriber.findMany({
		where: tag ? { tags: { has: tag } } : undefined,
		orderBy: { createdAt: 'asc' }
	});
	const csv = toCsv(
		['email', 'first_name', 'tags', 'source', 'mailchimp_status', 'signed_up'],
		rows.map((r) => [
			r.email,
			r.firstName,
			r.tags.join(';'),
			r.source,
			r.mailchimpStatus,
			r.createdAt
		])
	);
	const date = new Date().toISOString().slice(0, 10);
	return new Response(csv, {
		headers: {
			'Content-Type': 'text/csv; charset=utf-8',
			'Content-Disposition': `attachment; filename="subscribers${tag ? `-${tag}` : ''}-${date}.csv"`
		}
	});
};
