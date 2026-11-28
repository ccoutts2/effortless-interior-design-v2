import { error, fail } from '@sveltejs/kit';
import * as v from 'valibot';
import { db } from '#lib/server/db.ts';
import { enquiryStatuses } from '#lib/admin-format.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const enquiry = await db.enquiry.findUnique({
		where: { id: params.id },
		include: { attachments: { orderBy: { createdAt: 'asc' } } }
	});
	if (!enquiry) error(404, 'Enquiry not found');
	return { enquiry };
};

const Update = v.object({
	status: v.picklist(enquiryStatuses),
	notes: v.pipe(v.string(), v.trim(), v.maxLength(5000))
});

export const actions: Actions = {
	default: async ({ params, request }) => {
		const parsed = v.safeParse(Update, Object.fromEntries(await request.formData()));
		if (!parsed.success) return fail(400, { error: 'Please choose a valid status.' });
		await db.enquiry.update({
			where: { id: params.id },
			data: { status: parsed.output.status, notes: parsed.output.notes || null }
		});
		return { saved: true };
	}
};
