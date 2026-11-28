/** Split images into balanced columns (shortest column first), keeping reading order. */
export function balanceColumns<T extends { image: { width: number; height: number } }>(
	items: T[],
	columns: number
): T[][] {
	const cols: T[][] = Array.from({ length: columns }, () => []);
	const heights = new Array(columns).fill(0);
	for (const item of items) {
		const shortest = heights.indexOf(Math.min(...heights));
		cols[shortest].push(item);
		heights[shortest] += item.image.height / item.image.width;
	}
	return cols;
}
