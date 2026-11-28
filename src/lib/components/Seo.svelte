<script lang="ts">
	import { page } from '$app/state';

	type Props = {
		title: string;
		description?: string | null;
		image?: string | null;
		noIndex?: boolean;
	};
	let { title, description = null, image = null, noIndex = false }: Props = $props();
	const canonical = $derived(new URL(page.url.pathname, page.url.origin).href);
</script>

<svelte:head>
	<title>{title}</title>
	{#if description}<meta name="description" content={description} />{/if}
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Effortless Interior Design" />
	<meta property="og:title" content={title} />
	{#if description}<meta property="og:description" content={description} />{/if}
	<meta property="og:url" content={canonical} />
	{#if image}<meta property="og:image" content={image} />{/if}
	<meta name="twitter:card" content="summary_large_image" />
	{#if noIndex}<meta name="robots" content="noindex" />{/if}
</svelte:head>
