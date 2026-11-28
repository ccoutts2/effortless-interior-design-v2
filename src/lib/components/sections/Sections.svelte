<script lang="ts">
	import Picture from '../Picture.svelte';
	import PortableText from '../PortableText.svelte';
	import Testimonials from '../Testimonials.svelte';
	import Newsletter from '../Newsletter.svelte';
	import { page } from '$app/state';
	import { reveal, revealImage } from '#lib/reveal.ts';
	import type { ImageSet } from '#lib/types.ts';

	// Page-builder sections from Sanity. Each type matches a schema in studio/schemaTypes/sections.
	type Section = { _type: string; _key: string; [key: string]: unknown };
	let { sections }: { sections: Section[] } = $props();

	// Sections are validated by the Sanity schema; treat fields loosely here.
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const s = (section: Section) => section as Record<string, any>;
	const image = (value: unknown) => value as ImageSet | null;
	const link = (value: unknown) => value as { label: string; href: string } | null;
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- links come from the CMS -->
{#each sections as section, index (section._key)}
	{@const d = s(section)}
	<div class={index === 0 ? '' : 'mt-24 md:mt-32'}>
		{#if section._type === 'sectionHero'}
			<header class="wrap pt-36 md:pt-48">
				<div class="flex max-w-4xl flex-col gap-5" {@attach reveal}>
					{#if d.eyebrow}<p class="eyebrow">{d.eyebrow}</p>{/if}
					<h1 class="display-xl">{d.heading}</h1>
				</div>
				{#if d.image}<div class="mt-12" {@attach revealImage}>
						<Picture
							image={image(d.image)}
							sizes="100vw"
							class="aspect-[3/2] md:aspect-[21/9]"
							priority
						/>
					</div>{/if}
			</header>
		{:else if section._type === 'sectionText'}
			<section class="wrap grid gap-8 md:grid-cols-12" {@attach reveal}>
				<div class="md:col-span-4">
					{#if d.eyebrow}<p class="eyebrow">{d.eyebrow}</p>{/if}
					{#if d.heading}<h2 class="display-md mt-3">{d.heading}</h2>{/if}
				</div>
				<PortableText value={d.body} class="prose-copy text-lg md:col-span-7 md:col-start-6" />
			</section>
		{:else if section._type === 'sectionTextImage'}
			<section class="wrap grid items-center gap-12 md:grid-cols-2 md:gap-16">
				<div class={d.imageSide === 'left' ? 'md:order-2' : ''} {@attach reveal}>
					{#if d.eyebrow}<p class="eyebrow">{d.eyebrow}</p>{/if}
					{#if d.heading}<h2 class="display-md mt-3">{d.heading}</h2>{/if}
					<PortableText value={d.body} class="prose-copy mt-6" />
					{#if link(d.link)}<a href={link(d.link)!.href} class="btn mt-8">
							{link(d.link)!.label}
						</a>{/if}
				</div>
				<div {@attach revealImage}>
					<Picture
						image={image(d.image)}
						sizes="(min-width: 48rem) 45vw, 100vw"
						class="aspect-[4/5]"
					/>
				</div>
			</section>
		{:else if section._type === 'sectionImageGrid'}
			<section class="wrap">
				{#if d.heading}<h2 class="display-md mb-10">{d.heading}</h2>{/if}
				<ul class="grid gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
					{#each d.images as item ((item as { key: string }).key)}
						<li {@attach revealImage}>
							<Picture
								image={(item as { image: ImageSet }).image}
								sizes="(min-width: 48rem) 30vw, 50vw"
								class="aspect-[3/4]"
							/>
						</li>
					{/each}
				</ul>
			</section>
		{:else if section._type === 'sectionQuote'}
			<figure
				class="wrap mx-auto flex max-w-3xl flex-col items-center gap-6 text-center"
				{@attach reveal}
			>
				<blockquote class="display-md">“{d.quote}”</blockquote>
				{#if d.attribution}<figcaption class="eyebrow">{d.attribution}</figcaption>{/if}
			</figure>
		{:else if section._type === 'sectionTestimonials'}
			<Testimonials items={(d.items ?? []) as never[]} heading={d.heading} />
		{:else if section._type === 'sectionCta'}
			<section class="wrap grid items-center gap-12 md:grid-cols-2 md:gap-16">
				<div class="flex flex-col gap-6" {@attach reveal}>
					<h2 class="display-lg">{d.heading}</h2>
					<PortableText value={d.body} class="prose-copy text-lg" />
					{#if link(d.link)}<a href={link(d.link)!.href} class="btn self-start">
							{link(d.link)!.label}
						</a>{/if}
				</div>
				{#if d.image}<div {@attach revealImage}>
						<Picture
							image={image(d.image)}
							sizes="(min-width: 48rem) 45vw, 100vw"
							class="aspect-[4/5]"
						/>
					</div>{/if}
			</section>
		{:else if section._type === 'sectionFaq'}
			<section class="wrap mx-auto max-w-3xl">
				{#if d.heading}<h2 class="display-md mb-8">{d.heading}</h2>{/if}
				<div class="divide-y divide-line border-y border-line">
					{#each d.items as item ((item as { _key: string })._key)}
						{@const f = item as { question: string; answer: unknown[] }}
						<details class="group py-5">
							<summary class="flex items-center justify-between gap-6 font-display text-xl">
								{f.question}<span
									aria-hidden="true"
									class="transition-transform group-open:rotate-45"
								>
									+
								</span>
							</summary>
							<PortableText value={f.answer} class="prose-copy mt-4" />
						</details>
					{/each}
				</div>
			</section>
		{:else if section._type === 'sectionNewsletter'}
			<Newsletter heading={d.heading ?? page.data.settings?.newsletterHeading ?? ''} />
		{/if}
	</div>
{/each}
<!-- eslint-enable svelte/no-navigation-without-resolve -->
