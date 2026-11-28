/**
 * Load launch content into Sanity.
 *
 *   MIGRATE_IMAGE_DIR=/path/to/photos npx tsx scripts/migrate/run.ts --dataset development [--replace]
 *
 * - development: --replace overwrites existing documents (safe; test data).
 * - production: documents are only CREATED IF MISSING, so Holly's later edits are never overwritten.
 * - Legal pages are created as unpublished drafts for Holly to approve.
 */
import 'dotenv/config';
import { createClient, type SanityClient } from '@sanity/client';
import { readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import * as c from './content.ts';
import { privacy, terms } from './legal.ts';
import {
	fromLines,
	htmlToBlocks,
	key,
	paragraphs,
	type Block,
	type ImageBlock
} from './portable-text.ts';

const args = process.argv.slice(2);
const dataset = args[args.indexOf('--dataset') + 1];
const replace = args.includes('--replace');
if (dataset !== 'development' && dataset !== 'production') {
	console.error('Usage: --dataset development|production [--replace]');
	process.exit(1);
}
if (replace && dataset === 'production') {
	console.error(
		'✖ --replace is not allowed on production: it would overwrite edits made in the Studio.'
	);
	process.exit(1);
}
const imageDir = process.env.MIGRATE_IMAGE_DIR;
if (!imageDir) {
	console.error('Set MIGRATE_IMAGE_DIR to the folder of downloaded photos.');
	process.exit(1);
}

const client: SanityClient = createClient({
	projectId: process.env.SANITY_PROJECT_ID!,
	dataset,
	apiVersion: process.env.SANITY_API_VERSION ?? '2026-11-01',
	token: process.env.SANITY_API_WRITE_TOKEN,
	useCdn: false
});

// ─── Images ───────────────────────────────────────────────────────────────────

const uploaded = new Map<string, string>();

// Uploads run one at a time (Sanity limits concurrent requests), with a retry on 429.
let queue: Promise<unknown> = Promise.resolve();
function serial<T>(task: () => Promise<T>): Promise<T> {
	const run = queue.then(async () => {
		for (let attempt = 0; ; attempt++) {
			try {
				return await task();
			} catch (error) {
				const status = (error as { statusCode?: number }).statusCode;
				if (status !== 429 || attempt >= 5) throw error;
				await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
			}
		}
	});
	queue = run.catch(() => undefined);
	return run;
}

async function uploadFile(file: string): Promise<string> {
	if (uploaded.has(file)) return uploaded.get(file)!;
	const asset = await serial(() =>
		client.assets.upload('image', readFileSync(join(imageDir!, file)), { filename: basename(file) })
	).catch((error) => {
		throw new Error(`Upload failed for ${file}: ${(error as Error).message}`);
	});
	uploaded.set(file, asset._id);
	return asset._id;
}

/** substackcdn.com/image/fetch/<transforms>/<encoded original URL> -> the original image. */
export function originalImageUrl(url: string): string {
	const match = url.match(/\/image\/fetch\/[^/]+\/(https?%3A%2F%2F.+)$/);
	return match ? decodeURIComponent(match[1]) : url;
}

/** Ask Substack's CDN for a JPEG (handles HEIC/AVIF originals), capped at 2400px. */
export const asJpeg = (originalUrl: string) =>
	`https://substackcdn.com/image/fetch/w_2400,c_limit,f_jpg,q_85/${encodeURIComponent(originalUrl)}`;

async function uploadUrl(cdnUrl: string): Promise<string> {
	const original = originalImageUrl(cdnUrl);
	if (uploaded.has(original)) return uploaded.get(original)!;
	const url = asJpeg(original);
	const res = await fetch(url);
	if (!res.ok) throw new Error(`Could not download ${url}: ${res.status}`);
	const bytes = Buffer.from(await res.arrayBuffer());
	const asset = await serial(() =>
		client.assets.upload('image', bytes, {
			filename: `${basename(new URL(original).pathname)
				.replace(/\.\w+$/, '')
				.slice(0, 70)}.jpg`
		})
	).catch((error) => {
		throw new Error(
			`Upload failed for ${url} (${res.headers.get('content-type')}): ${(error as Error).message}`
		);
	});
	uploaded.set(original, asset._id);
	return asset._id;
}

async function image(img: c.Img | { file: string; alt: string } | null | undefined) {
	if (!img) return undefined;
	const ref = await uploadFile(img.file);
	const hotspot =
		'hotspot' in img && img.hotspot
			? { _type: 'sanity.imageHotspot', x: img.hotspot.x, y: img.hotspot.y, width: 1, height: 1 }
			: undefined;
	return {
		_type: 'imageWithAlt',
		asset: { _type: 'reference', _ref: ref },
		alt: img.alt,
		...('caption' in img && img.caption ? { caption: img.caption } : {}),
		...(hotspot
			? { hotspot, crop: { _type: 'sanity.imageCrop', top: 0, bottom: 0, left: 0, right: 0 } }
			: {})
	};
}

const withKey = <T extends object>(item: T) => ({ _key: key(), ...item });
const link = (l: { label: string; href: string }) => ({ _type: 'link', ...l });
const ref = (id: string) => ({ _type: 'reference', _ref: id, _key: key() });

// ─── Documents ────────────────────────────────────────────────────────────────

async function buildDocs() {
	const docs: Record<string, unknown>[] = [];

	docs.push({
		_id: 'siteSettings',
		_type: 'siteSettings',
		...c.settings,
		seo: { _type: 'seo', ...c.settings.seo }
	});

	docs.push({
		_id: 'homePage',
		_type: 'homePage',
		eyebrow: c.home.eyebrow,
		portrait: await image(c.home.portrait),
		tagline: c.home.tagline,
		intro: paragraphs(c.home.intro),
		introLink: link(c.home.introLink),
		servicesHeading: c.home.servicesHeading,
		services: await Promise.all(
			c.home.services.map(async (s) =>
				withKey({
					_type: 'serviceCard',
					title: s.title,
					label: s.label,
					lead: s.lead || undefined,
					body: s.body,
					image: await image(s.image),
					link: link(s.link)
				})
			)
		),
		portfolioHeading: c.home.portfolioHeading,
		featuredProjects: c.projects.map((p) => ref(p.id)),
		projectLinkLabel: c.home.projectLinkLabel,
		testimonialsHeading: c.home.testimonialsHeading,
		pressHeading: c.home.pressHeading,
		ctaHeading: c.home.ctaHeading,
		ctaText: paragraphs(c.home.ctaText),
		ctaLink: link(c.home.ctaLink),
		ctaImage: await image(c.home.ctaImage)
	});

	docs.push({
		_id: 'aboutPage',
		_type: 'aboutPage',
		eyebrow: c.about.eyebrow,
		heading: c.about.heading,
		image: await image(c.about.image),
		intro: paragraphs(c.about.intro),
		body: paragraphs(c.about.body)
	});

	docs.push({
		_id: 'onSitePage',
		_type: 'onSitePage',
		eyebrow: c.onSite.eyebrow,
		heading: c.onSite.heading,
		image: await image(c.onSite.image),
		intro: paragraphs(c.onSite.intro),
		body: [...paragraphs([c.onSite.bodyHeading], 'h2'), ...paragraphs(c.onSite.body)],
		pricing: paragraphs(c.onSite.pricing),
		formHeading: c.onSite.formHeading
	});

	docs.push({
		_id: 'remotePage',
		_type: 'remotePage',
		eyebrow: c.remote.eyebrow,
		heading: c.remote.heading,
		image: await image(c.remote.image),
		intro: paragraphs(c.remote.intro),
		stepsHeading: c.remote.stepsHeading,
		steps: c.remote.steps.map((s) =>
			withKey({ _type: 'step', title: s.title, body: paragraphs(s.body) })
		),
		tradeHeading: c.remote.tradeHeading,
		tradeText: paragraphs(c.remote.tradeText),
		tiersHeading: c.remote.tiersHeading,
		tiers: c.remote.tiers.map((t) => withKey({ _type: 'tier', ...t })),
		tiersNote: c.remote.tiersNote,
		callLabel: c.remote.callLabel,
		faqs: c.remote.faqs.map((f) =>
			withKey({
				_type: 'faq',
				question: f.question,
				answer: paragraphs(f.answer),
				linkLabel: f.linkLabel
			})
		),
		onSitePromoHeading: c.remote.onSitePromoHeading,
		onSitePromoText: paragraphs(c.remote.onSitePromoText),
		onSitePromoLink: link(c.remote.onSitePromoLink)
	});

	docs.push({
		_id: 'membershipPage',
		_type: 'membershipPage',
		eyebrow: c.membership.eyebrow,
		heading: c.membership.heading,
		status: c.membership.status,
		image: await image(c.membership.image),
		intro: paragraphs(c.membership.intro),
		features: c.membership.features.map((f) => withKey({ _type: 'feature', ...f })),
		waitlistLabel: c.membership.waitlistLabel
	});

	docs.push({
		_id: 'contactPage',
		_type: 'contactPage',
		eyebrow: c.contact.eyebrow,
		heading: c.contact.heading,
		intro: paragraphs(c.contact.intro)
	});
	docs.push({ _id: 'journalPage', _type: 'journalPage', ...c.journal });
	docs.push({ _id: 'portfolioPage', _type: 'portfolioPage', ...c.portfolio });

	for (const t of c.testimonials) {
		const { id, headline, ...rest } = t;
		docs.push({ _id: id, _type: 'testimonial', ...(headline ? { headline } : {}), ...rest });
	}
	for (const p of c.press)
		docs.push({
			_id: p.id,
			_type: 'pressItem',
			publication: p.publication,
			logo: await image(p.logo),
			order: p.order
		});

	for (const p of c.projects) {
		docs.push({
			_id: p.id,
			_type: 'project',
			title: p.title,
			slug: { _type: 'slug', current: p.slug },
			hidden: false,
			location: p.location,
			rooms: p.rooms,
			cover: await image(p.cover),
			...(p.lead ? { lead: await image(p.lead) } : {}),
			gallery: await Promise.all(p.gallery.map(async (g) => withKey((await image(g))!))),
			order: p.order
		});
	}

	for (const h of c.heroSlides) {
		docs.push({
			_id: h.id,
			_type: 'heroSlide',
			image: {
				_type: 'responsiveImage',
				desktop: await image(h.desktop),
				mobile: await image(h.mobile)
			},
			project: { _type: 'reference', _ref: h.project },
			order: h.order
		});
	}

	for (const page of [terms, privacy]) {
		docs.push({
			_id: `drafts.${page.id}`,
			_type: 'legalPage',
			title: page.title,
			slug: { _type: 'slug', current: page.slug },
			updatedAt: new Date().toISOString().slice(0, 10),
			body: fromLines(page.lines)
		});
	}

	docs.push(...(await substackPosts()));
	return docs;
}

// ─── Substack ─────────────────────────────────────────────────────────────────

async function substackPosts() {
	const rss = await (await fetch('https://thepoetryofhome.substack.com/feed')).text();
	const items = [...rss.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
	const field = (item: string, name: string) =>
		item
			.match(new RegExp(`<${name}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${name}>`))?.[1]
			?.trim() ?? '';
	const docs = [];
	for (const item of items) {
		const url = field(item, 'link');
		const slug = new URL(url).pathname.split('/').filter(Boolean).pop()!;
		const html =
			item.match(/<content:encoded><!\[CDATA\[([\s\S]*?)\]\]><\/content:encoded>/)?.[1] ?? '';
		const coverUrl = item.match(/<enclosure url="([^"]+)"/)?.[1];
		const title = field(item, 'title');
		const blocks = htmlToBlocks(html);
		const body = [];
		for (const b of blocks) {
			if (b._type === 'imageWithAlt') {
				const img = b as ImageBlock;
				body.push({
					_type: 'imageWithAlt',
					_key: img._key,
					asset: { _type: 'reference', _ref: await uploadUrl(img.src) },
					alt: img.alt || title,
					...(img.caption ? { caption: img.caption } : {})
				});
			} else body.push(b as Block);
		}
		docs.push({
			_id: `post-${slug}`,
			_type: 'post',
			title,
			slug: { _type: 'slug', current: slug },
			publishedAt: new Date(field(item, 'pubDate')).toISOString(),
			category: 'Essay',
			excerpt: field(item, 'description').slice(0, 300),
			...(coverUrl
				? {
						cover: {
							_type: 'imageWithAlt',
							asset: { _type: 'reference', _ref: await uploadUrl(coverUrl) },
							alt: title
						}
					}
				: {}),
			body,
			substackUrl: url
		});
	}
	return docs;
}

// ─── Write ────────────────────────────────────────────────────────────────────

const docs = await buildDocs();
const tx = client.transaction();
for (const doc of docs) {
	if (replace) tx.createOrReplace(doc as { _id: string; _type: string });
	else tx.createIfNotExists(doc as { _id: string; _type: string });
}
await tx.commit({ visibility: 'async' });
console.log(
	`✔ ${dataset}: ${docs.length} documents ${replace ? 'written' : 'created if missing'}, ${uploaded.size} images uploaded.`
);
