import 'dotenv/config';
import { createClient } from '@sanity/client';
import { beforeAll, describe, expect, it } from 'vitest';

/**
 * Checks the changes Holly asked for in "Notes on Artefact" are in the content.
 * Reads the development dataset (public, published content only).
 */
const client = createClient({
	projectId: process.env.SANITY_PROJECT_ID!,
	dataset: 'development',
	apiVersion: process.env.SANITY_API_VERSION ?? '2026-11-01',
	useCdn: false,
	perspective: 'published'
});

type Doc = Record<string, unknown>;
let docs: Record<string, Doc>;
let allText = '';

beforeAll(async () => {
	const list = await client.fetch<Doc[]>(
		`*[_type in ["homePage","aboutPage","remotePage","onSitePage","membershipPage","contactPage","journalPage","siteSettings","testimonial"]]`
	);
	docs = Object.fromEntries(list.map((d) => [d._id as string, d]));
	allText = JSON.stringify(list);
});

const text = (blocks: unknown) =>
	((blocks as { children?: { text: string }[] }[]) ?? [])
		.map((b) => (b.children ?? []).map((c) => c.text).join(''))
		.join('\n');

describe('Holly’s notes: home page', () => {
	it('uses the new eyebrow, tagline, welcome and link', () => {
		const home = docs.homePage;
		expect(home.eyebrow).toBe('British Interior Designer · UK & USA');
		expect(home.tagline).toBe(
			'Thoughtfully layered interiors for those who want their homes to feel relaxed and personal.'
		);
		expect(text(home.intro)).toMatch(/^Welcome, I’m Holly\. Cambridge-trained/);
		expect((home.introLink as { label: string }).label).toBe('learn more about my approach');
		expect(home.projectLinkLabel).toBe('view project');
	});
	it('prices remote design per room and introduces Home Schooled', () => {
		const services = docs.homePage.services as { title: string; label: string; body: string }[];
		expect(services.find((s) => s.title === 'Remote Design')?.label).toMatch(/per room$/);
		const hs = services.find((s) => s.title === 'Home Schooled');
		expect(hs?.label).toBe('Monthly masterclass and Q&A. Coming soon');
		expect(hs?.body).toContain('growing library of helpful resources and guides');
	});
	it('fixes the "chose" typo', () => {
		expect(text(docs.homePage.ctaText)).toContain('which service to choose');
	});
});

describe('Holly’s notes: remote design', () => {
	it('names the tiers Foundations and Full Scheme with the new prices', () => {
		const tiers = docs.remotePage.tiers as { name: string; price: string; features: string[] }[];
		expect(tiers.map((t) => [t.name, t.price])).toEqual([
			['Foundations', 'From £1,695 + VAT'],
			['Full Scheme', '£2,495 + VAT']
		]);
		expect(tiers[0].features).toContain('Full Design Scheme (8 key items)');
	});
	it('never says "package" or "Complete Interior"', () => {
		expect(JSON.stringify(docs.remotePage)).not.toMatch(/package|Complete Interior/i);
	});
	it('keeps the 15-minute call and fixes typos', () => {
		const all = JSON.stringify(docs.remotePage);
		expect(all).toContain('15-minute introductory call');
		expect(all).toContain('for an additional fee');
		expect(all).toContain('where you can review');
	});
});

describe('Holly’s notes: other pages', () => {
	it('renames the membership and uses her copy', () => {
		expect(docs.siteSettings.membershipName).toBe('Home Schooled');
		expect(docs.membershipPage.heading).toBe('Home Schooled');
		expect(text(docs.membershipPage.intro)).toMatch(
			/^A monthly membership for those who love decorating/
		);
		const features = docs.membershipPage.features as { title: string; body: string }[];
		expect(features.find((f) => f.title === 'Masterclass')?.body).toBe(
			'A new lesson every month, focussing on your most pressing decorating dilemmas'
		);
		expect(features.find((f) => f.title === 'The library')?.body).toBe(
			'Every past session, whenever you need it, plus an archive of helpful resources'
		);
	});
	it('updates the contact text and journal heading', () => {
		expect(text(docs.contactPage.intro)).toContain(
			'If you need help deciding which of my services is for you'
		);
		expect(docs.journalPage.heading).toBe('Notes on what makes a home');
	});
	it('relabels Rachel as a Remote Design client and fixes testimonial typos', () => {
		expect(docs['testimonial-rachel'].service).toBe('Remote Design client');
		expect(docs['testimonial-allie'].quote).toContain('in a way that is so natural');
	});
	it('fixes the About page typos', () => {
		const about = text(docs.aboutPage.body);
		expect(about).toContain('I was a historic buildings consultant');
		expect(about).toContain('‘Yes, this is me’');
	});
	it('no longer mentions consultations', () => {
		expect(allText).not.toMatch(/Book a Consultation|Consultation Client/);
	});
});
