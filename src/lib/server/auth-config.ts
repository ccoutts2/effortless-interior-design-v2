import { betterAuth, type BetterAuthPlugin } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import type { PrismaClient } from './generated/prisma/client.ts';

export type AuthConfig = {
	db: PrismaClient;
	secret: string;
	baseURL: string;
	plugins?: BetterAuthPlugin[];
};

/**
 * Better Auth for the studio admin area. Kept free of `$app/*` imports so scripts
 * (scripts/create-admin.ts) and tests can build the same auth instance.
 *
 * - Public sign-up is disabled: admins are created by `npm run admin:create`.
 * - No HTTP auth endpoints are mounted (see hooks.server.ts); sign-in runs through our own
 *   form action, which checks Turnstile and our rate limiter first.
 */
export function createAuth({ db, secret, baseURL, plugins = [] }: AuthConfig) {
	return betterAuth({
		secret,
		baseURL,
		database: prismaAdapter(db, { provider: 'postgresql' }),
		emailAndPassword: {
			enabled: true,
			disableSignUp: true,
			minPasswordLength: 12,
			maxPasswordLength: 128
		},
		user: {
			additionalFields: {
				role: { type: 'string', required: false, defaultValue: 'member', input: false }
			}
		},
		session: {
			expiresIn: 60 * 60 * 24 * 14,
			updateAge: 60 * 60 * 24,
			cookieCache: { enabled: true, maxAge: 5 * 60 }
		},
		rateLimit: {
			enabled: true,
			storage: 'database',
			modelName: 'authRateLimit',
			window: 60,
			max: 20
		},
		// Must be last so Set-Cookie from server-side auth calls reaches the browser.
		plugins
	});
}

export type Auth = ReturnType<typeof createAuth>;
export type AuthSession = Auth['$Infer']['Session'];
