/** Old GoDaddy URLs (and the retired shop) mapped to the new pages, so links and rankings carry over. */
const exact: Record<string, string> = {
	'/remote-design-1': '/remote-interior-design',
	'/remote-design': '/remote-interior-design',
	'/on-site-design-1': '/on-site-interior-design',
	'/on-site-design': '/on-site-interior-design',
	'/consultations': '/remote-interior-design',
	'/resources': '/journal',
	'/privacy-policy': '/privacy',
	'/terms-and-conditions': '/terms',
	'/services': '/remote-interior-design',
	'/faq': '/contact',
	'/membership': '/home-schooled'
};

export function redirectFor(pathname: string): string | null {
	const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
	if (exact[path]) return exact[path];
	if (
		path === '/off-the-peg-schemes' ||
		path.startsWith('/off-the-peg-schemes/') ||
		path.startsWith('/shopping')
	)
		return '/';
	return null;
}
