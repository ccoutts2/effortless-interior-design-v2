import { describe, expect, it } from 'vitest';
import { makeImageSet, MAX_WIDTH } from './image.ts';

const image = {
	asset: {
		_id: 'image-abc123-3000x2000-jpg',
		metadata: { dimensions: { width: 3000, height: 2000 }, lqip: 'data:image/jpeg;base64,xx' }
	},
	hotspot: { x: 0.3, y: 0.6, width: 0.5, height: 0.5 },
	alt: 'Ochre bedroom'
};

describe('makeImageSet', () => {
	it('returns null without an asset', () => {
		expect(makeImageSet('p', 'production', null)).toBeNull();
	});

	it('builds an auto-format, cropped srcset with capped widths', () => {
		const set = makeImageSet('p', 'production', image, { widths: [400, 3000], aspect: 3 / 4 })!;
		expect(set.srcset).toContain('auto=format');
		expect(set.srcset).toContain('fit=crop');
		expect(set.srcset).toContain(`w=${MAX_WIDTH}`);
		expect(set.srcset).not.toContain('w=3000');
		expect(set.width).toBe(MAX_WIDTH);
		expect(set.height).toBe(Math.round(MAX_WIDTH / (3 / 4)));
		expect(set.alt).toBe('Ochre bedroom');
		expect(set.lqip).toMatch(/^data:image/);
	});

	it('uses the hotspot for focal-point crops', () => {
		const set = makeImageSet('p', 'production', image, { aspect: 1 })!;
		expect(set.src).toMatch(/fp-x=0\.3|rect=/);
	});

	it('keeps the original ratio when no aspect is given', () => {
		const set = makeImageSet('p', 'production', image)!;
		expect(set.width / set.height).toBeCloseTo(1.5, 1);
	});
});
