import { redirect } from '@sveltejs/kit';
import { sequence, type Handle } from '@sveltejs/kit/hooks';
import { building } from '$app/env';
import { isAdminPath, isPrivatePath } from '#lib/server/admin.ts';
import { redirectFor } from '#lib/server/redirects.ts';

/**
 * Only admin pages and the sign-in page look up a session. Public pages never touch the
 * database here, so CDN-cached traffic (and bots) cost nothing extra.
 * Better Auth's HTTP endpoints are deliberately NOT mounted: sign-in runs through our own
 * form action, behind Turnstile and the rate limiter.
 */
const authHandle: Handle = async ({ event, resolve }) => {
	event.locals.user = null;
	event.locals.session = null;
	const path = event.url.pathname;
	if (!building && (isAdminPath(path) || path === '/sign-in')) {
		const { auth } = await import('#lib/server/auth.ts');
		const session = await auth.api.getSession({ headers: event.request.headers });
		event.locals.user = session?.user ?? null;
		event.locals.session = session?.session ?? null;
	}
	return resolve(event);
};

const guard: Handle = async ({ event, resolve }) => {
	const path = event.url.pathname;
	if (isAdminPath(path)) {
		if (!event.locals.user) {
			redirect(303, `/sign-in?next=${encodeURIComponent(path + event.url.search)}`);
		}
		if (event.locals.user.role !== 'admin') {
			return new Response('Forbidden', { status: 403 });
		}
	}
	if (path === '/sign-in' && event.locals.user?.role === 'admin') redirect(303, '/admin');
	return resolve(event);
};

/** 301s from the old site's URLs (cached on the CDN like any public response). */
const legacyRedirects: Handle = async ({ event, resolve }) => {
	const target = redirectFor(event.url.pathname);
	if (target) {
		return new Response(null, {
			status: 301,
			headers: {
				location: target + event.url.search,
				'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=31536000'
			}
		});
	}
	return resolve(event);
};

/** Private pages are never indexed or cached by the CDN. */
const privateHeaders: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);
	if (isPrivatePath(event.url.pathname)) {
		response.headers.set('X-Robots-Tag', 'noindex, nofollow');
		response.headers.set('Cache-Control', 'private, no-store');
	}
	return response;
};

export const handle = sequence(legacyRedirects, privateHeaders, authHandle, guard);
