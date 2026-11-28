import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-netlify';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter()
		})
	],
	test: {
		projects: [
			{
				extends: true,
				test: {
					name: 'unit',
					include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
					environment: 'node'
				}
			},
			{
				// Content checks against the Sanity development dataset (read-only).
				extends: true,
				test: {
					name: 'content',
					include: ['tests/content/**/*.test.ts'],
					environment: 'node',
					testTimeout: 30_000
				}
			},
			{
				// Integration tests against the Neon DEV branch only (guarded in tests/db/setup.ts).
				extends: true,
				test: {
					name: 'db',
					include: ['tests/db/**/*.test.ts'],
					environment: 'node',
					setupFiles: ['tests/db/setup.ts'],
					fileParallelism: false,
					testTimeout: 30_000
				}
			}
		]
	}
});
