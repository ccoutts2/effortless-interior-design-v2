<script lang="ts">
	import { resolve } from '$app/paths';
	import Picture from '#lib/components/Picture.svelte';
	import PortableText from '#lib/components/PortableText.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { balanceColumns } from '#lib/gallery.ts';
	import { reveal, revealImage } from '#lib/reveal.ts';

	let { data } = $props();
	const p = $derived(data.project);
	const two = $derived(balanceColumns(p.gallery, 2));
	const three = $derived(balanceColumns(p.gallery, 3));
	const details = $derived(
		[
			['Location', p.location],
			['Rooms', p.rooms],
			['Service', p.service]
		].filter(([, v]) => v) as [string, string][]
	);
</script>

<Seo
	title={p.seo?.title ?? `${p.title} | Portfolio | Effortless Interior Design`}
	description={p.seo?.description ??
		p.summary ??
		`${p.title}: an interior design project by Holly Lomax.`}
	image={p.ogImage}
/>

<header class="wrap pt-36 pb-12 md:pt-48 md:pb-16">
	<a
		href={resolve('/(site)/portfolio')}
		class="link-wipe text-[0.78rem] font-medium tracking-[0.18em] uppercase"
	>
		← All projects
	</a>
	<h1 class="display-xl mt-6 max-w-4xl" {@attach reveal}>{p.title}</h1>
</header>

<div class="wrap" {@attach revealImage}>
	<Picture
		image={p.lead}
		sizes="100vw"
		class="aspect-[4/3] md:aspect-[3/2] md:max-h-[85svh]"
		priority
	/>
</div>

<section class="wrap mt-16 grid gap-10 md:mt-24 md:grid-cols-12">
	{#if details.length}
		<dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 self-start text-sm md:col-span-4">
			{#each details as [label, value] (label)}
				<dt class="eyebrow">{label}</dt>
				<dd>{value}</dd>
			{/each}
		</dl>
	{/if}
	<div class="flex flex-col gap-6 md:col-span-7 md:col-start-6" {@attach reveal}>
		{#if p.summary}<p class="lead">{p.summary}</p>{/if}
		<PortableText value={p.story} class="prose-copy text-lg" />
	</div>
</section>

<section class="wrap mt-16 md:mt-24" aria-label="Gallery">
	<!-- Columns are balanced up front and every photo reserves its space, so nothing reflows while scrolling. -->
	<div class="flex flex-col gap-4 sm:hidden">
		{#each p.gallery as item (item.key)}
			<Picture image={item.image} sizes="100vw" />
		{/each}
	</div>
	<div class="hidden gap-4 sm:flex lg:hidden">
		{#each two as column, c (c)}
			<div class="flex flex-1 flex-col gap-4">
				{#each column as item (item.key)}
					<Picture image={item.image} sizes="45vw" />
				{/each}
			</div>
		{/each}
	</div>
	<div class="hidden gap-6 lg:flex">
		{#each three as column, c (c)}
			<div class="flex flex-1 flex-col gap-6">
				{#each column as item (item.key)}
					<Picture image={item.image} sizes="30vw" />
				{/each}
			</div>
		{/each}
	</div>
</section>

{#if p.more.length}
	<section class="wrap mt-24 md:mt-32" aria-labelledby="more-heading">
		<h2 id="more-heading" class="display-md border-t border-line pt-12">More projects</h2>
		<div class="mt-10 grid gap-12 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
			{#each p.more as project (project.slug)}
				<ProjectCard {...project} />
			{/each}
		</div>
	</section>
{/if}
