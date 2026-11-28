import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

/**
 * Browser tests run against a production build (`vite build && vite preview`).
 * Any server-side data access points at the DEVELOPMENT database only (see AGENTS.md).
 */
export default defineConfig({
	testDir: 'tests/e2e',
	globalSetup: './tests/e2e/global-setup.ts',
	globalTeardown: './tests/e2e/global-teardown.ts',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 2 : 0,
	reporter: [['list'], ['html', { open: 'never' }]],
	use: {
		baseURL: 'http://localhost:4173',
		trace: 'on-first-retry',
		screenshot: 'only-on-failure'
	},
	webServer: {
		command: 'npm run build && npm run preview -- --port 4173 --strictPort',
		port: 4173,
		reuseExistingServer: !process.env.CI,
		timeout: 180_000,
		env: {
			BETTER_AUTH_URL: 'http://localhost:4173',
			// Every browser shares one local IP, so the per-IP sign-in limit is raised for tests only.
			// The limiter itself is covered by tests/db/auth.test.ts.
			SIGN_IN_MAX_ATTEMPTS: '1000'
		}
	},
	projects: [
		{ name: 'chromium', use: { ...devices['Desktop Chrome'] } },
		{ name: 'firefox', use: { ...devices['Desktop Firefox'] } },
		{ name: 'webkit', use: { ...devices['Desktop Safari'] } },
		{ name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
		{ name: 'mobile-safari', use: { ...devices['iPhone 15'] } },
		// Smallest supported width: 360px (common compact Android phones).
		{
			name: 'mobile-360',
			use: { ...devices['Galaxy S9+'], viewport: { width: 360, height: 740 } }
		}
	]
});
