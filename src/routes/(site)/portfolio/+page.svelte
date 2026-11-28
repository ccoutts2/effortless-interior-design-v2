<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import Seo from '#lib/components/Seo.svelte';

	let { data } = $props();
</script>

<Seo
	title={data.page?.seo?.title ?? 'Portfolio | Effortless Interior Design'}
	description={data.page?.seo?.description ??
		'Selected interior design projects by Holly Lomax: layered English interiors across the UK.'}
/>

<PageHeader
	eyebrow={data.page?.eyebrow ?? 'Portfolio'}
	heading={data.page?.heading ?? 'Selected projects'}
/>

<section class="wrap grid gap-14 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
	{#each data.projects as project (project.slug)}
		<ProjectCard {...project} />
	{/each}
</section>
