/** Parse the ADMIN_EMAILS env value ("a@x.com, b@y.com") into a normalised list. */
export function parseAdminEmails(value: string | undefined): string[] {
	return (value ?? '')
		.split(',')
		.map((email) => email.trim().toLowerCase())
		.filter(Boolean);
}

/** Paths that need an admin session. */
export const isAdminPath = (path: string) => path === '/admin' || path.startsWith('/admin/');

/** Paths that must never be indexed or cached. */
export const isPrivatePath = (path: string) =>
	isAdminPath(path) || path === '/sign-in' || path.startsWith('/api/');

/** Only allow redirects back into the admin area (no open redirects). */
export function safeNext(next: string | null | undefined): string {
	if (!next || !next.startsWith('/admin') || next.startsWith('//')) return '/admin';
	return next;
}
