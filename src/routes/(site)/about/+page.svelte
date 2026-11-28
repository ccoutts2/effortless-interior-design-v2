<script lang="ts">
	import { resolve } from '$app/paths';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import PortableText from '#lib/components/PortableText.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { reveal, revealImage } from '#lib/reveal.ts';

	let { data } = $props();
	const p = $derived(data.page);
</script>

<Seo
	title={p.seo?.title ?? `${p.heading} | Effortless Interior Design`}
	description={p.seo?.description ??
		'Holly Lomax is a Cambridge-trained architectural historian and interior designer, specialising in layered English interiors.'}
/>

<PageHeader eyebrow={p.eyebrow} heading={p.heading} />

<section class="wrap grid gap-12 md:grid-cols-12 md:gap-10">
	<div class="md:sticky md:top-28 md:col-span-5 md:self-start" {@attach revealImage}>
		<Picture image={p.image} sizes="(min-width: 48rem) 40vw, 100vw" class="aspect-[3/4]" />
	</div>
	<div class="flex flex-col gap-8 md:col-span-6 md:col-start-7" {@attach reveal}>
		<PortableText value={p.intro} class="lead prose-copy" />
		<PortableText value={p.body} class="prose-copy text-lg" />
		<div class="flex flex-wrap gap-8 pt-4">
			<a
				href={resolve('/(site)/on-site-interior-design')}
				class="link-wipe text-[0.78rem] font-medium tracking-[0.18em] uppercase"
			>
				On site design
			</a>
			<a
				href={resolve('/(site)/remote-interior-design')}
				class="link-wipe text-[0.78rem] font-medium tracking-[0.18em] uppercase"
			>
				Remote design
			</a>
		</div>
	</div>
</section>
