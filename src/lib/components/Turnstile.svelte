<script lang="ts">
	import { PUBLIC_TURNSTILE_SITE_KEY } from '$app/env/public';

	type Props = { action?: string };
	let { action = 'form' }: Props = $props();

	/** Renders Cloudflare Turnstile; it adds a hidden `cf-turnstile-response` input to the form. */
	function turnstile(node: HTMLElement) {
		const w = window as unknown as {
			turnstile?: { render: (el: HTMLElement, o: object) => string; remove: (id: string) => void };
		};
		let widgetId: string | undefined;
		const render = () => {
			if (!w.turnstile || widgetId) return;
			widgetId = w.turnstile.render(node, {
				sitekey: PUBLIC_TURNSTILE_SITE_KEY,
				action,
				theme: 'light',
				appearance: 'interaction-only'
			});
		};
		if (w.turnstile) render();
		else {
			const id = 'cf-turnstile-script';
			let script = document.getElementById(id) as HTMLScriptElement | null;
			if (!script) {
				script = document.createElement('script');
				script.id = id;
				script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
				script.async = true;
				script.defer = true;
				document.head.append(script);
			}
			script.addEventListener('load', render);
		}
		return () => {
			if (widgetId && w.turnstile) w.turnstile.remove(widgetId);
		};
	}
</script>

<div {@attach turnstile} class="min-h-0"></div>
