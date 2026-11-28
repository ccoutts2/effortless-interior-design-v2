<script lang="ts">
	import { jsonLd } from '#lib/structured-data.ts';

	let { data }: { data: unknown } = $props();
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON is serialised with "<" escaped (jsonLd), so it cannot break out of the script tag -->
	{@html `<script type="application/ld+json">${jsonLd(data)}</script>`}
</svelte:head>
