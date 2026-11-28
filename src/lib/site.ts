/** Primary navigation (Holly's order). The membership label comes from Sanity settings. */
export const navLeft = [
	{ href: '/about', label: 'About' },
	{ href: '/portfolio', label: 'Portfolio' },
	{ href: '/on-site-interior-design', label: 'On Site' },
	{ href: '/remote-interior-design', label: 'Remote' }
] as const;

export const navRight = (membershipName: string) =>
	[
		{ href: '/home-schooled', label: membershipName },
		{ href: '/journal', label: 'Journal' },
		{ href: '/contact', label: 'Contact' }
	] as const;

export const isCurrent = (pathname: string, href: string) =>
	pathname === href || pathname.startsWith(`${href}/`);
