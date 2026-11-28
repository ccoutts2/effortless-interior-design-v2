import { fetchContent } from '#lib/server/sanity/load.ts';
import { SETTINGS_QUERY } from '#lib/server/sanity/queries.ts';
import type { LayoutServerLoad } from './$types';

type Settings = {
	membershipName?: string;
	calendlyUrl?: string;
	email?: string;
	instagram?: string;
	newsletterHeading?: string;
	extraNav?: { title: string; slug: string }[];
} | null;

export const load: LayoutServerLoad = async () => {
	const settings = await fetchContent<Settings>(SETTINGS_QUERY);
	return {
		settings: {
			membershipName: settings?.membershipName ?? 'Home Schooled',
			calendlyUrl: settings?.calendlyUrl ?? null,
			email: settings?.email ?? 'info@effortlessinteriordesign.com',
			instagram: settings?.instagram ?? null,
			newsletterHeading:
				settings?.newsletterHeading ??
				'For thoughtful insights & project availability, sign up for my newsletter.',
			extraNav: settings?.extraNav ?? []
		}
	};
};
