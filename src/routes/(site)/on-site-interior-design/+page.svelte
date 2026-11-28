<script lang="ts">
	import EnquiryForm from '#lib/components/EnquiryForm.svelte';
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
		'Full on-site interior design: concept, project co-ordination and installation, across the UK and internationally.'}
/>

<PageHeader eyebrow={p.eyebrow} heading={p.heading}>
	<PortableText value={p.intro} class="lead prose-copy mt-4" />
</PageHeader>

<div class="wrap" {@attach revealImage}>
	<Picture image={p.image} sizes="100vw" class="aspect-[4/3] md:aspect-[21/9]" />
</div>

<section class="wrap mt-20 grid gap-12 md:mt-28 md:grid-cols-12">
	<div class="md:col-span-7" {@attach reveal}>
		<PortableText value={p.body} class="prose-copy text-lg" />
	</div>
	<aside
		class="flex flex-col gap-4 border-t border-line pt-8 md:col-span-4 md:col-start-9 md:border-t-0 md:border-l md:pt-0 md:pl-10"
		{@attach reveal}
	>
		<h2 class="eyebrow">Pricing</h2>
		<PortableText value={p.pricing} class="prose-copy" />
	</aside>
</section>

<section id="enquire" class="mt-24 bg-panel md:mt-32" aria-labelledby="enquire-heading">
	<div class="wrap grid gap-12 py-20 md:grid-cols-12 md:py-28">
		<div class="flex flex-col gap-5 md:col-span-4" {@attach reveal}>
			<h2 id="enquire-heading" class="display-md">
				{p.formHeading ?? 'Tell me about your project'}
			</h2>
			<PortableText value={p.formIntro} class="prose-copy text-muted" />
		</div>
		<div class="md:col-span-7 md:col-start-6">
			<EnquiryForm type="onsite" id="onsite" />
		</div>
	</div>
</section>
