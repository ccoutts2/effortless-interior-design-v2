import { db } from '#lib/server/db.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [newEnquiries, totalEnquiries, subscribers, waitlist, latest] = await Promise.all([
		db.enquiry.count({ where: { status: 'new' } }),
		db.enquiry.count(),
		db.subscriber.count(),
		db.subscriber.count({ where: { tags: { has: 'home-schooled-waitlist' } } }),
		db.enquiry.findMany({
			orderBy: { createdAt: 'desc' },
			take: 5,
			select: { id: true, name: true, type: true, status: true, createdAt: true }
		})
	]);
	return { stats: { newEnquiries, totalEnquiries, subscribers, waitlist }, latest };
};
