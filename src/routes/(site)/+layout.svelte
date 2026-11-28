<script lang="ts">
	import { page } from '$app/state';
	import Newsletter from '#lib/components/Newsletter.svelte';
	import Preloader from '#lib/components/Preloader.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import JsonLd from '#lib/components/JsonLd.svelte';
	import logo from '#lib/assets/logo.svg';
	import { graph, siteNodes, type Node } from '#lib/structured-data.ts';

	let { data, children } = $props();
	const isHome = $derived(page.url.pathname === '/');
	const schema = $derived(
		graph([
			...siteNodes({
				origin: page.url.origin,
				logo,
				email: data.settings.email,
				instagram: data.settings.instagram
			}),
			...((page.data.schema as Node[] | undefined) ?? [])
		])
	);
</script>

<JsonLd data={schema} />

{#if isHome}<Preloader />{/if}

<SiteHeader membershipName={data.settings.membershipName} overlay={isHome} />

<main id="main" tabindex="-1" class="outline-none">
	{@render children()}
</main>

<div class="mt-24 md:mt-32">
	<Newsletter heading={data.settings.newsletterHeading} />
</div>

<div class="mt-24 md:mt-32">
	<SiteFooter
		membershipName={data.settings.membershipName}
		email={data.settings.email}
		instagram={data.settings.instagram}
		extraNav={data.settings.extraNav}
	/>
</div>
