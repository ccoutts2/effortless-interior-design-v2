<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import Sections from '#lib/components/sections/Sections.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';

	let { data } = $props();
	const startsWithHero = $derived(data.doc.sections[0]?._type === 'sectionHero');
</script>

<Seo
	title={data.doc.seo?.title ?? `${data.doc.title} | Effortless Interior Design`}
	description={data.doc.seo?.description}
	noIndex={data.doc.seo?.noIndex}
/>

{#if !startsWithHero}<PageHeader heading={data.doc.title} />{/if}

<Sections sections={data.doc.sections} />
