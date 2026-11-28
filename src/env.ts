import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (value: string | undefined) => value || undefined;

const origin = (value: string | undefined): string => {
	if (!value)
		throw new Error('A site origin is required, e.g. https://effortlessinteriordesign.com');
	const withProtocol = /^https?:\/\//.test(value) ? value : `https://${value}`;
	try {
		return new URL(withProtocol).origin;
	} catch {
		throw new Error(`Expected a URL like https://example.com (got "${value}")`);
	}
};

/**
 * Typed environment variables. Local values always point at DEVELOPMENT resources.
 * Variables for later phases (Sanity, Resend, Mailchimp...) are added when used.
 */
export const variables = defineEnvVars({
	DATABASE_URL: {
		description: 'Pooled Neon Postgres connection string (app runtime). Local: the dev project.'
	},
	PROD_DATABASE_HOST: {
		description: 'Neon production endpoint id; used by the database guard only (optional).',
		schema: optional
	},
	BETTER_AUTH_SECRET: {
		description: 'Random 32+ character secret used to sign admin sessions.'
	},
	BETTER_AUTH_URL: {
		description: 'Public origin of the site, e.g. https://effortlessinteriordesign.com',
		schema: origin
	},
	ADMIN_EMAILS: {
		description: 'Comma-separated emails allowed to be admins (Holly and the developer).'
	},
	RATE_LIMIT_SALT: {
		description: 'Random salt for hashing IPs/emails in rate-limit keys.'
	},
	SIGN_IN_MAX_ATTEMPTS: {
		description: 'Sign-in attempts allowed per 15 minutes per IP and per email (default 5).',
		schema: (value) => {
			const n = value ? Number.parseInt(value, 10) : 5;
			if (!Number.isFinite(n) || n < 1)
				throw new Error('SIGN_IN_MAX_ATTEMPTS must be a positive integer');
			return n;
		}
	},
	TURNSTILE_SECRET_KEY: {
		description: 'Cloudflare Turnstile secret key (test key locally).'
	},
	PUBLIC_TURNSTILE_SITE_KEY: {
		description: 'Cloudflare Turnstile site key (test key locally).',
		public: true
	},
	PUBLIC_SANITY_STUDIO_URL: {
		description: 'Link to Sanity Studio from the admin area (optional until Phase 3).',
		public: true,
		schema: optional
	}
});
