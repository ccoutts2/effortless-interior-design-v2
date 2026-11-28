import { PUBLIC_SANITY_STUDIO_URL } from '$app/env/public';
import type { LayoutServerLoad } from './$types';

// The admin guard in hooks.server.ts has already required an admin session.
export const load: LayoutServerLoad = async ({ locals }) => {
	return {
		user: { name: locals.user!.name, email: locals.user!.email },
		studioUrl: PUBLIC_SANITY_STUDIO_URL ?? null
	};
};
