<script lang="ts">
	import { page } from '$app/state';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import PortableText from '#lib/components/PortableText.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Testimonials from '#lib/components/Testimonials.svelte';
	import { reveal, revealImage } from '#lib/reveal.ts';

	let { data } = $props();
	const p = $derived(data.page);
	// Calendly popup arrives in Phase 5; until then the button links to the booking page or contact.
	const callHref = $derived(page.data.settings?.calendlyUrl ?? '/contact');
	const callLabel = $derived(p.callLabel ?? 'Book an introductory call');
</script>

<Seo
	title={p.seo?.title ?? `${p.heading} | Effortless Interior Design`}
	description={p.seo?.description ??
		'Remote interior design, priced per room: furniture layout, concept, full design scheme and trade discounts, wherever you live.'}
/>

<!-- eslint-disable svelte/no-navigation-without-resolve -- Calendly link or site path -->
<PageHeader eyebrow={p.eyebrow} heading={p.heading} />

<section class="wrap grid gap-12 md:grid-cols-12 md:gap-10">
	<div class="md:col-span-5" {@attach revealImage}>
		<Picture image={p.image} sizes="(min-width: 48rem) 40vw, 100vw" class="aspect-[3/4]" />
	</div>
	<div class="flex flex-col gap-8 md:col-span-6 md:col-start-7" {@attach reveal}>
		<PortableText value={p.intro} class="prose-copy text-lg" />
		<a href={callHref} class="btn btn-solid self-start">{callLabel}</a>
	</div>
</section>

{#if p.steps.length}
	<section class="wrap mt-24 md:mt-32" aria-labelledby="steps-heading">
		<div class="border-t border-line pt-16 md:pt-24">
			<h2 id="steps-heading" class="display-lg" {@attach reveal}>
				{p.stepsHeading ?? 'How Does It Work?'}
			</h2>
			<ol class="mt-12">
				{#each p.steps as step, i (step._key)}
					<li
						class="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-10"
						{@attach reveal}
					>
						<span class="font-display text-5xl text-rose md:col-span-2" aria-hidden="true">
							{i + 1}
						</span>
						<h3 class="display-md md:col-span-4">
							<span class="sr-only">Step {i + 1}: </span>{step.title}
						</h3>
						<PortableText value={step.body} class="prose-copy md:col-span-6" />
					</li>
				{/each}
			</ol>
		</div>
	</section>
{/if}

{#if p.tradeHeading}
	<section class="mt-16 bg-panel" {@attach reveal}>
		<div class="wrap flex flex-col gap-4 py-14 md:flex-row md:items-baseline md:gap-16">
			<h2 class="display-md md:w-1/3">{p.tradeHeading}</h2>
			<PortableText value={p.tradeText} class="prose-copy text-lg" />
		</div>
	</section>
{/if}

{#if p.tiers?.length}
	<section class="wrap mt-24 md:mt-32" aria-labelledby="tiers-heading">
		<h2 id="tiers-heading" class="display-lg" {@attach reveal}>
			{p.tiersHeading ?? 'Service Tiers'}
		</h2>
		<div class="mt-12 grid gap-6 md:grid-cols-2">
			{#each p.tiers as tier (tier._key)}
				<article
					class="flex flex-col gap-6 border p-8 md:p-10 {tier.highlight
						? 'border-ink bg-panel'
						: 'border-line'}"
					{@attach reveal}
				>
					<h3 class="text-[0.85rem] font-medium tracking-[0.2em] uppercase">{tier.name}</h3>
					{#if tier.price}<p class="display-md">{tier.price}</p>{/if}
					{#if tier.summary}<p class="text-muted">{tier.summary}</p>{/if}
					<ul class="divide-y divide-line border-y border-line">
						{#each tier.features ?? [] as feature (feature)}
							<li class="py-3">{feature}</li>
						{/each}
					</ul>
					<a href={callHref} class="btn mt-auto self-start">{callLabel}</a>
				</article>
			{/each}
		</div>
		{#if p.tiersNote}<p class="mt-6 text-sm text-muted">{p.tiersNote}</p>{/if}
	</section>
{/if}

{#if p.faqs.length}
	<section class="wrap mt-24 grid gap-12 md:mt-32 md:grid-cols-2">
		{#each p.faqs as faq (faq._key)}
			<div class="flex flex-col gap-4" {@attach reveal}>
				<h2 class="display-md">{faq.question}</h2>
				<PortableText value={faq.answer} class="prose-copy" />
				{#if faq.linkLabel}
					<a
						href={callHref}
						class="link-wipe self-start text-[0.78rem] font-medium tracking-[0.18em] uppercase"
					>
						{faq.linkLabel}
					</a>
				{/if}
			</div>
		{/each}
	</section>
{/if}

<div class="mt-24 md:mt-32">
	<Testimonials items={data.testimonials} heading="Remote Design clients" />
</div>

{#if p.onSitePromoHeading}
	<section class="wrap mt-24 grid gap-8 md:mt-32 md:grid-cols-12" {@attach reveal}>
		<h2 class="display-lg md:col-span-5">{p.onSitePromoHeading}</h2>
		<div class="flex flex-col gap-6 md:col-span-6 md:col-start-7">
			<PortableText value={p.onSitePromoText} class="prose-copy text-lg" />
			{#if p.onSitePromoLink}
				<a
					href={p.onSitePromoLink.href}
					class="link-wipe self-start text-[0.78rem] font-medium tracking-[0.18em] uppercase"
				>
					{p.onSitePromoLink.label}
				</a>
			{/if}
		</div>
	</section>
{/if}
<!-- eslint-enable svelte/no-navigation-without-resolve -->
