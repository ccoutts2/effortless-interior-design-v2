import { describe, expect, it } from 'vitest';
import { htmlToBlocks, rewriteHref } from './portable-text.ts';

describe('rewriteHref', () => {
	it('maps old site URLs to new pages', () => {
		expect(rewriteHref('https://effortlessinteriordesign.com/remote-design-1')).toBe(
			'/remote-interior-design'
		);
		expect(rewriteHref('https://www.effortlessinteriordesign.com/')).toBe('/');
		expect(rewriteHref('https://example.com/x')).toBe('https://example.com/x');
	});
});

describe('htmlToBlocks', () => {
	it('converts paragraphs, marks, links, headings, lists and figures; skips widgets', () => {
		const html =
			'<p>Hello <strong>bold</strong> and <em>soft</em> <a href="https://effortlessinteriordesign.com/remote-design-1">Remote</a>.</p>' +
			'<h3>A heading</h3><ul><li>One</li><li>Two</li></ul>' +
			'<div class="captioned-image-container"><figure><img src="https://cdn.test/a.jpg" alt="A room"><figcaption>Caption</figcaption></figure></div>' +
			'<div class="subscription-widget-wrap"><p>Subscribe now</p></div><hr>';
		const blocks = htmlToBlocks(html);
		expect(
			blocks.map((b) => (b._type === 'block' ? b.style + (b.listItem ?? '') : b._type))
		).toEqual(['normal', 'h2', 'normalbullet', 'normalbullet', 'imageWithAlt']);
		const first = blocks[0] as {
			children: { text: string; marks: string[] }[];
			markDefs: { href: string }[];
		};
		expect(first.children.map((c) => c.text).join('')).toBe('Hello bold and soft Remote.');
		expect(first.children.find((c) => c.text === 'bold')?.marks).toEqual(['strong']);
		expect(first.markDefs[0].href).toBe('/remote-interior-design');
		expect(blocks[4]).toMatchObject({
			src: 'https://cdn.test/a.jpg',
			alt: 'A room',
			caption: 'Caption'
		});
	});
});
