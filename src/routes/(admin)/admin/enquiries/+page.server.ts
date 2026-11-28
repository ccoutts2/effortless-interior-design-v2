import { db } from '#lib/server/db.ts';
import { enquiryStatuses } from '#lib/admin-format.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const param = url.searchParams.get('status');
	const status = enquiryStatuses.find((s) => s === param) ?? null;
	const enquiries = await db.enquiry.findMany({
		where: status ? { status } : undefined,
		orderBy: { createdAt: 'desc' },
		take: 200,
		select: {
			id: true,
			name: true,
			email: true,
			type: true,
			status: true,
			budget: true,
			createdAt: true,
			_count: { select: { attachments: true } }
		}
	});
	return { enquiries, status };
};
