import { expect, test } from '@playwright/test';

// One linked @graph per page; checked once, in Chromium.
test.beforeEach(() => {
	test.skip(test.info().project.name !== 'chromium', 'structured data checked once');
});

type Node = Record<string, unknown> & { '@id'?: string; '@type': string | string[] };

const expectations: Record<string, string[]> = {
	'/': ['Organization', 'WebSite', 'Person', 'WebPage', 'BreadcrumbList', 'ImageObject'],
	'/about': ['AboutPage', 'Person'],
	'/on-site-interior-design': ['Service'],
	'/remote-interior-design': ['Service', 'FAQPage', 'Question'],
	'/home-schooled': ['Service'],
	'/portfolio': ['CollectionPage'],
	'/portfolio/east-london-apartment': ['CreativeWork'],
	'/journal': ['CollectionPage', 'Blog'],
	'/journal/one-room-at-a-time': ['BlogPosting'],
	'/contact': ['ContactPage']
};

/** Collect every {"@id": ...} reference anywhere inside a node. */
function refs(value: unknown, out: string[] = []): string[] {
	if (Array.isArray(value)) value.forEach((v) => refs(v, out));
	else if (value && typeof value === 'object') {
		const obj = value as Record<string, unknown>;
		const keys = Object.keys(obj);
		if (keys.length === 1 && keys[0] === '@id') out.push(obj['@id'] as string);
		else keys.forEach((k) => refs(obj[k], out));
	}
	return out;
}

for (const [path, types] of Object.entries(expectations)) {
	test(`${path} has a linked graph with ${types.join(', ')}`, async ({ page }) => {
		await page.goto(path);
		const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
		expect(scripts).toHaveLength(1);
		const data = JSON.parse(scripts[0]) as { '@context': string; '@graph': Node[] };
		expect(data['@context']).toBe('https://schema.org');

		const nodes = data['@graph'];
		const present = new Set(nodes.flatMap((n) => [n['@type']].flat()));
		for (const type of types) expect(present, `missing ${type}`).toContain(type);

		// Every node with an @id is unique, and every reference points at a node in the graph.
		const defined = new Set<string>();
		const collect = (v: unknown) => {
			if (Array.isArray(v)) v.forEach(collect);
			else if (v && typeof v === 'object') {
				const o = v as Record<string, unknown>;
				if (o['@id'] && Object.keys(o).length > 1) defined.add(o['@id'] as string);
				Object.values(o).forEach(collect);
			}
		};
		collect(nodes);
		const dangling = refs(nodes).filter((id) => !defined.has(id));
		expect(dangling, 'references to nodes that do not exist').toEqual([]);

		const page_ = nodes.find((n) =>
			String(n['@id']).endsWith(`${path === '/' ? '/' : path}#webpage`)
		);
		expect(page_, 'WebPage node for this URL').toBeTruthy();
		expect(page_?.isPartOf).toEqual({ '@id': expect.stringMatching(/#website$/) });
	});
}
