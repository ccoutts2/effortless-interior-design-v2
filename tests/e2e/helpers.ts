import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

/** Collect console errors and failed requests for the lifetime of a page. */
export function watchErrors(page: Page) {
	const errors: string[] = [];
	page.on('console', (msg) => {
		if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
	});
	page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
	page.on('requestfailed', (req) => {
		// Requests cancelled by navigation or a reload are not failures.
		const reason = req.failure()?.errorText ?? '';
		if (/ABORTED|cancelled|NS_BINDING_ABORTED|Load request cancelled/i.test(reason)) return;
		errors.push(`requestfailed: ${req.url()} (${reason})`);
	});
	return errors;
}

/** Fail on serious or critical WCAG 2.2 AA violations. */
export async function expectNoSeriousA11yViolations(page: Page) {
	// Scroll reveals start below-the-fold text at opacity 0; check the settled page instead.
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.reload({ waitUntil: 'load' });
	await page.waitForTimeout(300);
	const results = await new AxeBuilder({ page })
		.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
		.analyze();
	const serious = results.violations.filter(
		(v) => v.impact === 'serious' || v.impact === 'critical'
	);
	expect(serious.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
}

/** The page body must never scroll sideways. */
export async function expectNoHorizontalOverflow(page: Page) {
	const overflow = await page.evaluate(
		() => document.documentElement.scrollWidth - document.documentElement.clientWidth
	);
	expect(overflow).toBeLessThanOrEqual(0);
}
