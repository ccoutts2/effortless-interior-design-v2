import { expect, test } from '@playwright/test';
import {
	expectNoHorizontalOverflow,
	expectNoSeriousA11yViolations,
	watchErrors
} from './helpers.ts';

test.describe('home page', () => {
	test('renders the brand, one h1 and no errors', async ({ page }) => {
		const errors = watchErrors(page);
		await page.goto('/');

		await expect(page).toHaveTitle(/Effortless Interior Design/);
		await expect(
			page.getByRole('link', { name: 'Effortless Interior Design, home' })
		).toBeVisible();
		await expect(page.locator('h1')).toHaveCount(1);
		await expect(page.locator('h1')).toContainText('Thoughtfully layered interiors');
		await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
		await expect(page.locator('html')).toHaveAttribute('lang', 'en-GB');
		expect(errors).toEqual([]);
	});

	test('is accessible and does not overflow', async ({ page }) => {
		await page.goto('/');
		await expectNoSeriousA11yViolations(page);
		await expectNoHorizontalOverflow(page);
	});

	test('skip link is the first focus stop and targets main', async ({ page, browserName }) => {
		test.skip(
			browserName === 'webkit',
			'Safari only tabs to links when "Tab highlights each item" is on'
		);
		await page.goto('/');
		await page.keyboard.press('Tab');
		const skip = page.getByRole('link', { name: 'Skip to content' });
		await expect(skip).toBeFocused();
		await expect(skip).toHaveAttribute('href', '#main');
	});
});

test.describe('errors', () => {
	test('unknown URLs return a designed 404', async ({ page }) => {
		const response = await page.goto('/this-room-does-not-exist');
		expect(response?.status()).toBe(404);
		await expect(page.getByRole('heading', { level: 1 })).toContainText('doesn’t exist');
		await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
		await expect(page.getByRole('link', { name: 'Back to the home page' })).toHaveAttribute(
			'href',
			'/'
		);
		await expectNoSeriousA11yViolations(page);
	});
});

test.describe('legacy URLs', () => {
	for (const [from, to] of [
		['/off-the-peg-schemes', '/'],
		['/remote-design-1', '/remote-interior-design'],
		['/on-site-design-1', '/on-site-interior-design'],
		['/consultations', '/remote-interior-design']
	]) {
		test(`${from} redirects to ${to}`, async ({ request }) => {
			const response = await request.get(from, { maxRedirects: 0 });
			expect(response.status()).toBe(301);
			expect(response.headers()['location']).toBe(to);
		});
	}
});
