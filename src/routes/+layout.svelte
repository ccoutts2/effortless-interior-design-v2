<script lang="ts">
	import './layout.css';
	import Lenis from 'lenis';
	import { beforeNavigate, onNavigate } from '$app/navigation';

	let { children } = $props();
	let lenis: Lenis | undefined;

	// An unfinished glide would drag SvelteKit's scroll reset towards the old target. Stop it first.
	beforeNavigate(() => {
		lenis?.stop();
		lenis?.start();
	});

	// Smooth wheel scrolling. Lenis honours prefers-reduced-motion itself and leaves touch native.
	$effect(() => {
		const instance = new Lenis({ autoRaf: true, lerp: 0.1 });
		lenis = instance;

		// Same-page hash links glide too (Lenis' own anchor option fights the browser jump).
		const onclick = (event: MouseEvent) => {
			if (event.defaultPrevented || event.button !== 0) return;
			if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
			const link = (event.target as Element).closest('a');
			if (!link?.hash || link.hasAttribute('data-native-scroll')) return;
			const url = new URL(link.href);
			if (url.origin !== location.origin || url.pathname !== location.pathname) return;
			const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
			if (!target) return;
			event.preventDefault();
			instance.scrollTo(target, { offset: -96 });
		};
		document.addEventListener('click', onclick, true);

		return () => {
			document.removeEventListener('click', onclick, true);
			instance.destroy();
			lenis = undefined;
		};
	});

	// Soft cross-fade between pages (animation in layout.css).
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<a class="skip-link" href="#main" data-native-scroll>Skip to content</a>

{@render children()}
