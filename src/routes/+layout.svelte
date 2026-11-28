<script lang="ts">
	import './layout.css';
	import { onNavigate } from '$app/navigation';

	let { children } = $props();

	// Soft cross-fade between pages where the View Transitions API exists.
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<a class="skip-link" href="#main">Skip to content</a>

{@render children()}
