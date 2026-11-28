import { randomUUID } from 'node:crypto';
import { parse, type HTMLElement, type Node } from 'node-html-parser';

export const key = () => randomUUID().replace(/-/g, '').slice(0, 12);

export type Span = { _type: 'span'; _key: string; text: string; marks: string[] };
export type Block = {
	_type: 'block';
	_key: string;
	style: string;
	children: Span[];
	markDefs: { _type: 'link'; _key: string; href: string }[];
	listItem?: 'bullet' | 'number';
	level?: number;
};
export type ImageBlock = {
	_type: 'imageWithAlt';
	_key: string;
	src: string;
	alt: string;
	caption?: string;
};

/** Plain paragraphs to Portable Text blocks. */
export function paragraphs(lines: string[], style = 'normal'): Block[] {
	return lines.filter(Boolean).map((text) => ({
		_type: 'block',
		_key: key(),
		style,
		markDefs: [],
		children: [{ _type: 'span', _key: key(), text, marks: [] }]
	}));
}

/** '## ' heading, '- ' bullet, otherwise paragraph (used for the legal drafts). */
export function fromLines(lines: string[]): Block[] {
	return lines.map((line) => {
		const heading = line.startsWith('## ');
		const bullet = line.startsWith('- ');
		const text = heading || bullet ? line.slice(heading ? 3 : 2) : line;
		return {
			_type: 'block',
			_key: key(),
			style: heading ? 'h2' : 'normal',
			markDefs: [],
			children: [{ _type: 'span', _key: key(), text, marks: [] }],
			...(bullet ? { listItem: 'bullet' as const, level: 1 } : {})
		};
	});
}

/** Old site URLs in Substack posts point at the new pages. */
export function rewriteHref(href: string): string {
	const map: Record<string, string> = {
		'/remote-design-1': '/remote-interior-design',
		'/on-site-design-1': '/on-site-interior-design',
		'/consultations': '/remote-interior-design',
		'/contact': '/contact',
		'/about': '/about',
		'/resources': '/journal',
		'': '/'
	};
	try {
		const url = new URL(href);
		if (url.hostname.replace(/^www\./, '') === 'effortlessinteriordesign.com') {
			const path = url.pathname.replace(/\/$/, '');
			return map[path] ?? (path || '/');
		}
	} catch {
		/* relative or mailto links are kept */
	}
	return href;
}

function inline(node: Node, marks: string[], block: Block) {
	if (node.nodeType === 3) {
		const text = node.textContent.replace(/\s+/g, ' ');
		if (text) block.children.push({ _type: 'span', _key: key(), text, marks: [...marks] });
		return;
	}
	const el = node as HTMLElement;
	const tag = el.tagName?.toLowerCase();
	if (tag === 'br') {
		block.children.push({ _type: 'span', _key: key(), text: '\n', marks: [...marks] });
		return;
	}
	let next = marks;
	if (tag === 'strong' || tag === 'b') next = [...marks, 'strong'];
	if (tag === 'em' || tag === 'i') next = [...marks, 'em'];
	if (tag === 'a' && el.getAttribute('href')) {
		const def = {
			_type: 'link' as const,
			_key: key(),
			href: rewriteHref(el.getAttribute('href')!)
		};
		block.markDefs.push(def);
		next = [...marks, def._key];
	}
	el.childNodes.forEach((child) => inline(child, next, block));
}

function textBlock(el: HTMLElement, style: string, list?: 'bullet' | 'number'): Block | null {
	const block: Block = { _type: 'block', _key: key(), style, markDefs: [], children: [] };
	el.childNodes.forEach((child) => inline(child, [], block));
	// trim outer whitespace
	if (block.children.length) {
		block.children[0].text = block.children[0].text.replace(/^\s+/, '');
		const last = block.children[block.children.length - 1];
		last.text = last.text.replace(/\s+$/, '');
	}
	block.children = block.children.filter((s) => s.text.length > 0);
	if (block.children.length === 0) return null;
	if (list) Object.assign(block, { listItem: list, level: 1 });
	return block;
}

const SKIP = /subscription-widget|subscribe|share|button-wrapper|footnote-anchor|poll|digest/;

/** Substack post HTML to Portable Text (images returned with their source URL for upload). */
export function htmlToBlocks(html: string): (Block | ImageBlock)[] {
	const root = parse(html);
	const out: (Block | ImageBlock)[] = [];
	const walk = (el: HTMLElement) => {
		for (const child of el.childNodes) {
			if (child.nodeType !== 1) continue;
			const node = child as HTMLElement;
			const tag = node.tagName.toLowerCase();
			const cls = node.getAttribute('class') ?? '';
			if (SKIP.test(cls) || ['form', 'button', 'svg', 'hr', 'script', 'style'].includes(tag))
				continue;
			if (tag === 'p') {
				const b = textBlock(node, 'normal');
				if (b) out.push(b);
			} else if (tag === 'h1' || tag === 'h2' || tag === 'h3') {
				const b = textBlock(node, 'h2');
				if (b) out.push(b);
			} else if (tag === 'h4' || tag === 'h5') {
				const b = textBlock(node, 'h3');
				if (b) out.push(b);
			} else if (tag === 'blockquote') {
				const b = textBlock(node, 'blockquote');
				if (b) out.push(b);
			} else if (tag === 'ul' || tag === 'ol') {
				for (const li of node.querySelectorAll('li')) {
					const b = textBlock(li, 'normal', tag === 'ul' ? 'bullet' : 'number');
					if (b) out.push(b);
				}
			} else if (tag === 'figure' || cls.includes('captioned-image-container')) {
				const img = node.querySelector('img');
				const src = img?.getAttribute('src');
				if (src) {
					const caption = node.querySelector('figcaption')?.textContent.trim() || undefined;
					const altText = img?.getAttribute('alt')?.trim() || caption || '';
					out.push({ _type: 'imageWithAlt', _key: key(), src, alt: altText, caption });
				}
			} else {
				walk(node);
			}
		}
	};
	walk(root);
	return out;
}
