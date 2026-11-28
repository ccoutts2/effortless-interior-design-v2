import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (value: string | undefined) => value || undefined;

/**
 * Typed environment variables. Local values always point at DEVELOPMENT resources.
 * Variables for later phases (Sanity, Resend, Mailchimp, Turnstile...) are added when used.
 */
export const variables = defineEnvVars({
	DATABASE_URL: {
		description: 'Pooled Neon Postgres connection string (app runtime). Local: the dev project.'
	},
	PROD_DATABASE_HOST: {
		description: 'Neon production endpoint id; used by the database guard only (optional).',
		schema: optional
	}
});
