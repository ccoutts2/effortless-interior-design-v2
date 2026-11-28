import { createHash } from 'node:crypto';
import type { PrismaClient } from './generated/prisma/client.ts';

export type Limit = { max: number; windowMs: number };

/** Salted hash of an identifier (IP or email) so raw values are never stored. */
export function hashIdentifier(value: string, salt: string): string {
	return createHash('sha256')
		.update(`${salt}:${value.trim().toLowerCase()}`)
		.digest('hex')
		.slice(0, 32);
}

/** Rate-limit key for a route and identifier, e.g. "sign-in:ip:<hash>". */
export const limitKey = (scope: string, kind: 'ip' | 'email', value: string, salt: string) =>
	`${scope}:${kind}:${hashIdentifier(value, salt)}`;

/**
 * Fixed-window counter stored in Postgres (works across serverless instances).
 * Atomically increments and returns whether the request is allowed.
 */
export async function consume(
	db: PrismaClient,
	key: string,
	{ max, windowMs }: Limit,
	now = new Date()
): Promise<{ allowed: boolean; count: number; retryAfterSeconds: number }> {
	const expiresAt = new Date(now.getTime() + windowMs);
	const rows = await db.$queryRaw<{ count: number; expiresAt: Date }[]>`
		insert into rate_limit (key, count, "windowStart", "expiresAt")
		values (${key}, 1, ${now}, ${expiresAt})
		on conflict (key) do update set
			count = case when rate_limit."expiresAt" <= ${now} then 1 else rate_limit.count + 1 end,
			"windowStart" = case when rate_limit."expiresAt" <= ${now} then ${now} else rate_limit."windowStart" end,
			"expiresAt" = case when rate_limit."expiresAt" <= ${now} then ${expiresAt} else rate_limit."expiresAt" end
		returning count, "expiresAt"`;
	const row = rows[0];
	const retryAfterSeconds = Math.max(
		0,
		Math.ceil((row.expiresAt.getTime() - now.getTime()) / 1000)
	);
	return { allowed: row.count <= max, count: row.count, retryAfterSeconds };
}

/** Delete expired counters (called opportunistically; keeps the table tiny). */
export async function pruneExpired(db: PrismaClient, now = new Date()) {
	await db.rateLimit.deleteMany({ where: { expiresAt: { lt: now } } });
}
