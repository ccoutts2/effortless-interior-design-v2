/** Turn a title into a URL slug, e.g. "Hampshire Arts & Crafts House" -> "hampshire-arts-and-crafts-house". */
export const slugify = (text: string): string =>
	text
		.normalize('NFKD')
		.replace(/\p{M}/gu, '')
		.replace(/['’]/g, '')
		.replace(/&/g, ' and ')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
