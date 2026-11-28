import { describe, expect, it } from 'vitest';
import { balanceColumns } from './gallery.ts';

const item = (w: number, h: number, id: number) => ({ id, image: { width: w, height: h } });

describe('balanceColumns', () => {
	it('keeps every image and fills the shortest column first', () => {
		const items = [item(3, 4, 1), item(4, 3, 2), item(3, 4, 3), item(4, 3, 4), item(4, 3, 5)];
		const cols = balanceColumns(items, 2);
		expect(
			cols
				.flat()
				.map((i) => i.id)
				.sort()
		).toEqual([1, 2, 3, 4, 5]);
		expect(cols[0][0].id).toBe(1);
		expect(cols[1][0].id).toBe(2);
		expect(cols[1].map((i) => i.id)).toContain(3);
	});
	it('handles one column', () => {
		expect(balanceColumns([item(1, 1, 1)], 1)).toEqual([[item(1, 1, 1)]]);
	});
});
