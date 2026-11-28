import { PrismaNeon } from '@prisma/adapter-neon';
import { PrismaClient } from '../../src/lib/server/generated/prisma/client.ts';

/** Test-only client for the Neon dev project (the guard in setup.ts runs first). */
export const testDb = new PrismaClient({
	adapter: new PrismaNeon({ connectionString: process.env.DATABASE_URL ?? '' })
});

/** Unique marker so test rows are easy to find and remove. */
export const runId = `test-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
