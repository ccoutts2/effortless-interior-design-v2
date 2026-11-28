import { createClient } from '@sanity/client';
import { SANITY_API_VERSION, SANITY_DATASET, SANITY_PROJECT_ID } from '$app/env/private';

/**
 * Server-only Sanity client for PUBLISHED content. Visitors never talk to Sanity's API:
 * pages are rendered here and cached on Netlify's CDN, so Sanity is queried only on a
 * cache miss after a publish purge (see /api/revalidate). Protects the free-plan quota.
 */
export const sanity = createClient({
	projectId: SANITY_PROJECT_ID,
	dataset: SANITY_DATASET,
	apiVersion: SANITY_API_VERSION,
	useCdn: true,
	perspective: 'published'
});
