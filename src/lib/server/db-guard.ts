/**
 * Production database safety.
 *
 * Local development, tests and seeds must only ever touch the Neon `dev` branch.
 * Destructive commands are refused when a connection string points at the
 * production endpoint, unless ALLOW_PROD_WRITE=yes is set deliberately.
 */

/** Hostname of a Postgres connection string, or null if it cannot be parsed. */
export function hostOf(connectionString: string | undefined): string | null {
	if (!connectionString) return null;
	try {
		return new URL(connectionString).hostname;
	} catch {
		return null;
	}
}

/**
 * True when the connection string targets the production endpoint.
 * `prodEndpoint` is the Neon endpoint id, e.g. "ep-raspy-salad-avn28r17"; it matches both
 * the pooled ("ep-…-pooler.…") and direct hostnames.
 */
export function isProductionUrl(
	connectionString: string | undefined,
	prodEndpoint: string | undefined
): boolean {
	const host = hostOf(connectionString);
	if (!host || !prodEndpoint) return false;
	return (
		host === prodEndpoint ||
		host.startsWith(`${prodEndpoint}.`) ||
		host.startsWith(`${prodEndpoint}-pooler.`)
	);
}

export type GuardResult = { ok: true } | { ok: false; reason: string };

/** Decide whether a destructive database command may run with the given environment. */
export function checkDestructiveAllowed(env: Record<string, string | undefined>): GuardResult {
	const prod = env.PROD_DATABASE_HOST;
	if (!prod) {
		return {
			ok: false,
			reason: 'PROD_DATABASE_HOST is not set, so production cannot be ruled out.'
		};
	}
	const urls = [env.DATABASE_URL, env.DATABASE_URL_UNPOOLED].filter(Boolean) as string[];
	if (urls.length === 0) return { ok: false, reason: 'No DATABASE_URL is set.' };
	const hitsProd = urls.some((url) => isProductionUrl(url, prod));
	if (hitsProd && env.ALLOW_PROD_WRITE !== 'yes') {
		return {
			ok: false,
			reason:
				'DATABASE_URL points at PRODUCTION. Refusing. Local work must use the Neon dev branch. ' +
				'Production changes need explicit consent and ALLOW_PROD_WRITE=yes.'
		};
	}
	return { ok: true };
}
