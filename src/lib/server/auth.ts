import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { BETTER_AUTH_SECRET, BETTER_AUTH_URL } from '$app/env/private';
import { createAuth } from './auth-config.ts';
import { db } from './db.ts';

export const auth = createAuth({
	db,
	secret: BETTER_AUTH_SECRET,
	baseURL: BETTER_AUTH_URL,
	plugins: [sveltekitCookies(getRequestEvent)]
});
