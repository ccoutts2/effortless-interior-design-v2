import { db } from '#lib/server/db.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const tag = url.searchParams.get('tag')?.slice(0, 64) || null;
	const [subscribers, tagRows] = await Promise.all([
		db.subscriber.findMany({
			where: tag ? { tags: { has: tag } } : undefined,
			orderBy: { createdAt: 'desc' },
			take: 500
		}),
		db.$queryRaw<{ tag: string }[]>`select distinct unnest(tags) as tag from subscriber order by 1`
	]);
	return { subscribers, tag, tags: tagRows.map((r) => r.tag) };
};
