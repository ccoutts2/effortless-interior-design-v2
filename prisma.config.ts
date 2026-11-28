import 'dotenv/config';
import { defineConfig } from 'prisma/config';

// Migrations need a direct (unpooled) connection; the app uses the pooled one.
// Local .env ALWAYS points at the Neon `dev` branch. See scripts/guard-db.ts.
export default defineConfig({
	schema: 'prisma/schema.prisma',
	migrations: {
		path: 'prisma/migrations',
		seed: 'tsx prisma/seed.ts'
	},
	datasource: {
		url: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL ?? ''
	}
});
