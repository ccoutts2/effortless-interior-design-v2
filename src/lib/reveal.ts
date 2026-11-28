import type { Attachment } from 'svelte/attachments';

function observe(node: HTMLElement, key: 'reveal' | 'revealImage') {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	node.dataset[key] = 'pending';
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				node.dataset[key] = 'done';
				observer.disconnect();
			}
		},
		{ rootMargin: '0px 0px -10% 0px' }
	);
	observer.observe(node);
	return () => observer.disconnect();
}

/**
 * Text and blocks settle upwards into view. Server-rendered markup stays visible; the hidden
 * state is only applied in the browser, and never with reduced motion.
 */
export const reveal: Attachment<HTMLElement> = (node) => observe(node, 'reveal');

/** Images wipe up from their bottom edge as they enter the viewport. */
export const revealImage: Attachment<HTMLElement> = (node) => observe(node, 'revealImage');
