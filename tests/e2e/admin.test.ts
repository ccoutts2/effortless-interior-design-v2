import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { E2E_FILE } from './global-setup.ts';
import {
	expectNoHorizontalOverflow,
	expectNoSeriousA11yViolations,
	watchErrors
} from './helpers.ts';

type Fixture = {
	runId: string;
	email: string;
	memberEmail: string;
	password: string;
	enquiryId: string;
};
const fixture = (): Fixture => JSON.parse(readFileSync(E2E_FILE, 'utf8'));

async function signIn(page: Page, email: string, password: string) {
	await page.goto('/sign-in');
	await page.getByLabel('Email').fill(email);
	await page.getByLabel('Password').fill(password);
	// Turnstile test keys pass automatically once the hidden token field is present.
	await expect(page.locator('input[name="cf-turnstile-response"]')).toHaveCount(1, {
		timeout: 15_000
	});
	await expect
		.poll(() => page.locator('input[name="cf-turnstile-response"]').inputValue(), {
			timeout: 15_000
		})
		.not.toBe('');
	await Promise.all([
		page.waitForResponse((r) => r.url().includes('/sign-in') && r.request().method() === 'POST'),
		page.getByRole('button', { name: 'Sign in' }).click()
	]);
}

test.describe('admin access', () => {
	test('signed-out visitors are sent to sign-in with a return path', async ({ page }) => {
		await page.goto('/admin/enquiries');
		await expect(page).toHaveURL(/\/sign-in\?next=%2Fadmin%2Fenquiries/);
		await expect(page.getByRole('heading', { level: 1, name: 'Sign in' })).toBeVisible();
	});

	test('sign-in page is private, accessible and fits 360px', async ({ page }) => {
		const response = await page.goto('/sign-in');
		expect(response?.headers()['x-robots-tag']).toBe('noindex, nofollow');
		expect(response?.headers()['cache-control']).toBe('private, no-store');
		await expectNoSeriousA11yViolations(page);
		await expectNoHorizontalOverflow(page);
	});

	test('Better Auth HTTP endpoints are not exposed', async ({ request }) => {
		const res = await request.post('/api/auth/sign-in/email', {
			data: { email: 'x@example.test', password: 'whatever-password' }
		});
		expect([403, 404, 405]).toContain(res.status());
	});

	test('a submission without the bot check is rejected', async ({ request }) => {
		const res = await request.post('/sign-in', {
			form: { email: fixture().email, password: fixture().password },
			headers: { origin: 'http://localhost:4173', 'x-sveltekit-action': 'true' }
		});
		const body = await res.text();
		expect(body).toContain('security check');
	});

	test('a wrong password shows a generic error', async ({ page }) => {
		await signIn(page, fixture().email, 'definitely-not-the-password');
		await expect(page.getByRole('alert')).toContainText('didn’t work');
		await expect(page).toHaveURL(/\/sign-in/);
	});

	test('a non-admin account cannot open the admin area', async ({ page }) => {
		await signIn(page, fixture().memberEmail, fixture().password);
		const response = await page.goto('/admin');
		expect(response?.status()).toBe(403);
	});
});

test.describe('admin area', () => {
	test.beforeEach(async ({ page }) => {
		await signIn(page, fixture().email, fixture().password);
		await expect(page).toHaveURL(/\/admin$/);
	});

	test('overview shows counts and the seeded enquiry, with no errors', async ({ page }) => {
		const errors = watchErrors(page);
		await page.reload();
		await expect(page.getByRole('heading', { level: 1, name: 'Overview' })).toBeVisible();
		await expect(page.getByRole('link', { name: /New enquiries/ })).toBeVisible();
		await expect(page.getByText(`${fixture().runId} Client`).first()).toBeVisible();
		await expectNoSeriousA11yViolations(page);
		await expectNoHorizontalOverflow(page);
		expect(errors).toEqual([]);
	});

	test('an enquiry can be opened and its status updated', async ({ page }) => {
		await page.goto(`/admin/enquiries/${fixture().enquiryId}`);
		await expect(page.getByRole('heading', { level: 1 })).toContainText(
			`${fixture().runId} Client`
		);
		await expect(page.getByText('£25k - £50k')).toBeVisible();
		await page.getByLabel('Status').selectOption('contacted');
		await page.getByLabel('Private notes').fill('Called back, site visit booked.');
		await page.getByRole('button', { name: 'Save' }).click();
		await expect(page.getByText('Saved.')).toBeVisible();
		await page.reload();
		await expect(page.getByLabel('Status')).toHaveValue('contacted');
		await expectNoHorizontalOverflow(page);
	});

	test('enquiries can be filtered by status', async ({ page }) => {
		await page.goto('/admin/enquiries');
		await page.getByRole('link', { name: 'won', exact: true }).click();
		await expect(page).toHaveURL(/status=won/);
		await expect(page.getByRole('link', { name: 'won', exact: true })).toHaveAttribute(
			'aria-current',
			'page'
		);
	});

	test('subscribers export as a safe CSV', async ({ page }) => {
		await page.goto('/admin/subscribers?tag=home-schooled-waitlist');
		await expect(page.getByText(`${fixture().runId}-sub@example.test`)).toBeVisible();
		const response = await page.request.get(
			'/admin/subscribers/export.csv?tag=home-schooled-waitlist'
		);
		expect(response.headers()['content-type']).toContain('text/csv');
		const csv = await response.text();
		expect(csv.split('\r\n')[0]).toBe('email,first_name,tags,source,mailchimp_status,signed_up');
		expect(csv).toContain("'=Formula");
	});

	test('admin pages are never cached or indexed', async ({ page }) => {
		const response = await page.goto('/admin');
		expect(response?.headers()['cache-control']).toBe('private, no-store');
		expect(response?.headers()['x-robots-tag']).toBe('noindex, nofollow');
	});

	test('signing out ends the session', async ({ page }) => {
		await page.getByRole('button', { name: 'Sign out' }).click();
		await expect(page).toHaveURL(/\/sign-in/);
		await page.goto('/admin');
		await expect(page).toHaveURL(/\/sign-in/);
	});
});

test('buttons show a pointer cursor', async ({ page }) => {
	await page.goto('/sign-in');
	await expect(page.getByRole('button', { name: 'Sign in' })).toHaveCSS('cursor', 'pointer');
});
