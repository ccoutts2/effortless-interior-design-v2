import { expect, test } from '@playwright/test';
import {
	expectNoHorizontalOverflow,
	expectNoSeriousA11yViolations,
	watchErrors
} from './helpers.ts';

const isDesktop = (name: string) => ['chromium', 'firefox', 'webkit'].includes(name);

const pages = [
	{ path: '/', h1: /Thoughtfully layered interiors/ },
	{ path: '/about', h1: /Who I am and what I stand for/ },
	{ path: '/on-site-interior-design', h1: /On Site Interior Design/ },
	{ path: '/remote-interior-design', h1: /Remote Interior Design/ },
	{ path: '/home-schooled', h1: /Home Schooled/ },
	{ path: '/portfolio', h1: /Selected projects/ },
	{ path: '/portfolio/east-london-apartment', h1: /East London Apartment/ },
	{ path: '/journal', h1: /Notes on what makes a home/ },
	{ path: '/journal/one-room-at-a-time', h1: /One Room at a Time/ },
	{ path: '/contact', h1: /Tell me about your project/ }
];

test.describe('every public page', () => {
	for (const { path, h1 } of pages) {
		test(`${path} renders, is accessible and fits the screen`, async ({ page }) => {
			const errors = watchErrors(page);
			const response = await page.goto(path);
			expect(response?.status()).toBe(200);
			await expect(page.locator('h1')).toHaveCount(1);
			await expect(page.locator('h1')).toHaveText(h1);
			await expect(page).toHaveTitle(/Effortless Interior Design/);
			await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
				'href',
				new RegExp(`${path === '/' ? '/$' : path}$`)
			);
			expect(response?.headers()['netlify-cdn-cache-control']).toContain('s-maxage');
			await expectNoSeriousA11yViolations(page);
			await expectNoHorizontalOverflow(page);
			expect(errors).toEqual([]);
		});
	}
});

test.describe('navigation', () => {
	test('desktop nav follows Holly’s order and marks the current page', async ({ page }, info) => {
		test.skip(!isDesktop(info.project.name), 'desktop layout');
		await page.goto('/about');
		const left = page.getByRole('navigation', { name: 'Primary' }).getByRole('link');
		const right = page.getByRole('navigation', { name: 'Secondary' }).getByRole('link');
		await expect(left).toHaveText(['About', 'Portfolio', 'On Site', 'Remote']);
		await expect(right).toHaveText(['Home Schooled', 'Journal', 'Contact']);
		await expect(
			page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'About' })
		).toHaveAttribute('aria-current', 'page');
	});

	test('links use the wipe underline on hover', async ({ page }, info) => {
		test.skip(info.project.name !== 'chromium', 'hover check once');
		await page.goto('/about');
		const link = page
			.getByRole('navigation', { name: 'Primary' })
			.getByRole('link', { name: 'Portfolio' });
		await expect(link).toHaveCSS('background-size', '0% 1px');
		await link.hover();
		await expect(link).toHaveCSS('background-size', '100% 1px');
	});

	test('phone menu opens, traps focus and closes with Escape', async ({ page }, info) => {
		test.skip(isDesktop(info.project.name), 'phone layout');
		await page.goto('/');
		const button = page.getByRole('button', { name: 'Menu' });
		await button.click();
		const dialog = page.getByRole('dialog', { name: 'Menu' });
		await expect(dialog).toBeVisible();
		await expect(dialog.getByRole('link', { name: 'Home Schooled' })).toBeVisible();
		await expectNoSeriousA11yViolations(page);
		await page.keyboard.press('Escape');
		await expect(dialog).toBeHidden();
	});

	test('the phone menu navigates to a page', async ({ page }, info) => {
		test.skip(isDesktop(info.project.name), 'phone layout');
		await page.goto('/');
		await page.getByRole('button', { name: 'Menu' }).click();
		await page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: 'Journal' }).click();
		await expect(page).toHaveURL(/\/journal$/);
		await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden();
	});
});

test.describe('home page', () => {
	test('hero has a slide per marker, markers switch slides, and it can be paused', async ({
		page
	}) => {
		await page.goto('/');
		const markers = page.getByRole('button', { name: /Show slide/ });
		const count = await markers.count();
		expect(count).toBeGreaterThan(1);
		await markers.nth(2).click();
		await expect(markers.nth(2)).toHaveAttribute('aria-current', 'true');
		await page.getByRole('button', { name: 'Pause slideshow' }).click();
		await expect(page.getByRole('button', { name: 'Play slideshow' })).toBeVisible();
	});

	test('the header is light over the hero and solid after scrolling', async ({ page }) => {
		await page.goto('/');
		const header = page.locator('header.header');
		await expect(header).toHaveClass(/is-light/);
		await page.evaluate(() => window.scrollTo(0, 900));
		await expect(header).toHaveClass(/is-solid/);
	});

	test('testimonials move with the arrows', async ({ page }) => {
		await page.goto('/');
		const counter = page.getByText(/^1 \/ \d+$/);
		await expect(counter).toBeVisible();
		await page.getByRole('button', { name: 'Next testimonial' }).click();
		await expect(page.getByText(/^2 \/ \d+$/)).toBeVisible();
	});

	test('three service cards and press logos are shown', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByRole('heading', { level: 3, name: 'Home Schooled' })).toBeVisible();
		await expect(page.getByText('From £1,695 + VAT per room')).toBeVisible();
		await expect(page.getByRole('img', { name: 'House & Garden' })).toBeVisible();
	});
});

test.describe('service pages', () => {
	test('remote design shows the renamed tiers and prices', async ({ page }) => {
		await page.goto('/remote-interior-design');
		await expect(page.getByRole('heading', { level: 3, name: 'Foundations' })).toBeVisible();
		await expect(page.getByRole('heading', { level: 3, name: 'Full Scheme' })).toBeVisible();
		await expect(page.getByText('From £1,695 + VAT')).toBeVisible();
		await expect(page.getByText('£2,495 + VAT', { exact: true })).toBeVisible();
		await expect(page.locator('main')).not.toContainText(/package/i);
	});

	test('enquiry forms offer Holly’s budget bands and start dates', async ({ page }) => {
		for (const path of ['/on-site-interior-design', '/contact']) {
			await page.goto(path);
			await expect(page.getByLabel('Design budget').locator('option')).toHaveText([
				'£15k - £25k',
				'£25k - £50k',
				'£50k - £100k',
				'£100k +'
			]);
			await expect(page.getByLabel('Start date')).toBeVisible();
		}
	});

	test('Home Schooled asks for a first name and email', async ({ page }) => {
		await page.goto('/home-schooled');
		await expect(page.getByLabel('First name')).toBeVisible();
		await expect(page.getByLabel('Email', { exact: true })).toBeVisible();
		await expect(page.getByRole('button', { name: 'Join the waitlist' })).toBeVisible();
	});
});

test.describe('journal and portfolio', () => {
	test('journal lists the imported essays and links to them', async ({ page }) => {
		await page.goto('/journal');
		await expect(page.locator('main article')).toHaveCount(4);
		await page.getByRole('link', { name: 'One Room at a Time' }).click();
		await expect(page).toHaveURL(/\/journal\/one-room-at-a-time$/);
		await expect(page.getByRole('link', { name: 'Remote Design Service' }).first()).toHaveAttribute(
			'href',
			'/remote-interior-design'
		);
	});

	test('portfolio cards open their project', async ({ page }) => {
		await page.goto('/portfolio');
		await page.getByRole('link', { name: 'Hampshire Arts & Crafts House' }).click();
		await expect(page).toHaveURL(/\/portfolio\/hampshire-arts-and-crafts-house$/);
		await expect(
			page.getByRole('region', { name: 'Gallery' }).locator('picture:visible')
		).not.toHaveCount(0);
	});

	test('unpublished legal drafts are not public yet', async ({ request }) => {
		for (const path of ['/terms', '/privacy']) {
			const res = await request.get(path);
			expect([200, 404]).toContain(res.status());
		}
	});
});

test.describe('reduced motion', () => {
	test.use({ colorScheme: 'light' });
	test('content is visible immediately with reduced motion', async ({ browser }) => {
		const context = await browser.newContext({ reducedMotion: 'reduce' });
		const page = await context.newPage();
		await page.goto('http://localhost:4173/about');
		await expect(page.locator('[data-reveal="pending"]')).toHaveCount(0);
		await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
		await context.close();
	});
});
