import { fail, redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import * as v from 'valibot';
import { RATE_LIMIT_SALT, SIGN_IN_MAX_ATTEMPTS, TURNSTILE_SECRET_KEY } from '$app/env/private';
import { safeNext } from '#lib/server/admin.ts';
import { auth } from '#lib/server/auth.ts';
import { db } from '#lib/server/db.ts';
import { consume, limitKey, pruneExpired } from '#lib/server/rate-limit.ts';
import { verifyTurnstile } from '#lib/server/turnstile.ts';
import type { Actions } from './$types';

const SignIn = v.object({
	email: v.pipe(v.string(), v.trim(), v.toLowerCase(), v.email(), v.maxLength(254)),
	password: v.pipe(v.string(), v.minLength(1), v.maxLength(128))
});

const FIFTEEN_MINUTES = 15 * 60 * 1000;
const GENERIC_ERROR = 'That email and password combination didn’t work.';

export const actions: Actions = {
	default: async ({ request, url, getClientAddress }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '');
		const ip = getClientAddress();

		// 1. Bot check before anything else.
		const human = await verifyTurnstile(
			form.get('cf-turnstile-response'),
			TURNSTILE_SECRET_KEY,
			ip
		);
		if (!human.success) {
			return fail(400, { email, error: 'Please complete the security check and try again.' });
		}

		// 2. Rate limits: SIGN_IN_MAX_ATTEMPTS (default 5) per 15 minutes per IP, and per email.
		const limits = await Promise.all([
			consume(db, limitKey('sign-in', 'ip', ip, RATE_LIMIT_SALT), {
				max: SIGN_IN_MAX_ATTEMPTS,
				windowMs: FIFTEEN_MINUTES
			}),
			consume(db, limitKey('sign-in', 'email', email, RATE_LIMIT_SALT), {
				max: SIGN_IN_MAX_ATTEMPTS,
				windowMs: FIFTEEN_MINUTES
			})
		]);
		if (limits.some((l) => !l.allowed)) {
			const minutes = Math.ceil(Math.max(...limits.map((l) => l.retryAfterSeconds)) / 60);
			return fail(429, {
				email,
				error: `Too many attempts. Please try again in ${minutes} minutes.`
			});
		}
		if (Math.random() < 0.1) await pruneExpired(db);

		// 3. Validate and sign in.
		const parsed = v.safeParse(SignIn, Object.fromEntries(form));
		if (!parsed.success) return fail(400, { email, error: GENERIC_ERROR });

		try {
			await auth.api.signInEmail({ body: parsed.output, headers: request.headers });
		} catch (error) {
			if (error instanceof APIError) return fail(400, { email, error: GENERIC_ERROR });
			throw error;
		}

		redirect(303, safeNext(url.searchParams.get('next')));
	}
};
