<script lang="ts">
	import { resolve } from '$app/paths';
	import HeroSlideshow from '#lib/components/HeroSlideshow.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import PortableText from '#lib/components/PortableText.svelte';
	import PressStrip from '#lib/components/PressStrip.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Testimonials from '#lib/components/Testimonials.svelte';
	import { reveal, revealImage } from '#lib/reveal.ts';

	let { data } = $props();
</script>

<Seo
	title={data.seo?.title ?? 'Effortless Interior Design | Holly Lomax, British interior designer'}
	description={data.seo?.description ?? data.tagline}
	image={data.ogImage}
/>

<HeroSlideshow slides={data.slides} />

<!-- Intro: eyebrow, portrait, tagline (H1) and welcome -->
<section class="wrap grid gap-12 py-24 md:grid-cols-12 md:gap-10 md:py-32">
	<div class="md:col-span-5 md:col-start-1" {@attach revealImage}>
		<Picture image={data.portrait} sizes="(min-width: 48rem) 40vw, 100vw" class="aspect-[3/4]" />
	</div>
	<div class="flex flex-col justify-center gap-8 md:col-span-6 md:col-start-7" {@attach reveal}>
		{#if data.eyebrow}<p class="eyebrow">{data.eyebrow}</p>{/if}
		<h1 class="display-lg">{data.tagline}</h1>
		<PortableText value={data.intro} class="prose-copy text-lg" />
		{#if data.introLink}
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- CMS link -->
			<a
				href={data.introLink.href}
				class="link-wipe self-start text-[0.78rem] font-medium tracking-[0.18em] uppercase"
			>
				{data.introLink.label}
			</a>
		{/if}
	</div>
</section>

<!-- Design services -->
<section class="wrap" aria-labelledby="services-heading">
	<div class="border-t border-line pt-16 md:pt-24">
		<h2 id="services-heading" class="display-lg" {@attach reveal}>{data.servicesHeading}</h2>
		<ul class="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
			{#each data.services as service (service._key)}
				<li class="group relative flex flex-col gap-5" {@attach reveal}>
					<div class="overflow-hidden">
						<Picture
							image={service.image}
							sizes="(min-width: 48rem) 30vw, 100vw"
							class="aspect-[3/4]"
							imgClass="transition-transform duration-[1200ms] group-hover:scale-[1.035]"
						/>
					</div>
					{#if service.label}<p class="eyebrow">{service.label}</p>{/if}
					<h3 class="display-md">{service.title}</h3>
					{#if service.lead}<p class="font-medium">{service.lead}</p>{/if}
					{#if service.body}<p class="text-muted">{service.body}</p>{/if}
					{#if service.link}
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- CMS link -->
						<a
							href={service.link.href}
							class="link-wipe mt-auto self-start text-[0.78rem] font-medium tracking-[0.18em] uppercase after:absolute after:inset-0"
						>
							{service.link.label}
						</a>
					{/if}
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- Portfolio -->
{#if data.featured.length}
	<section class="wrap mt-24 md:mt-32" aria-labelledby="portfolio-heading">
		<div class="flex items-end justify-between gap-6 border-t border-line pt-16 md:pt-24">
			<h2 id="portfolio-heading" class="display-lg" {@attach reveal}>{data.portfolioHeading}</h2>
			<a
				href={resolve('/(site)/portfolio')}
				class="link-wipe text-[0.78rem] font-medium tracking-[0.18em] uppercase"
			>
				All projects
			</a>
		</div>
		<div class="mt-12 grid gap-12 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
			{#each data.featured as project (project.slug)}
				<ProjectCard {...project} linkLabel={data.projectLinkLabel} />
			{/each}
		</div>
	</section>
{/if}

<div class="mt-24 md:mt-32">
	<Testimonials items={data.testimonials} heading={data.testimonialsHeading} />
</div>

<div class="mt-24 md:mt-32">
	<PressStrip items={data.press} heading={data.pressHeading} />
</div>

<!-- Work with me -->
{#if data.cta.heading}
	<section class="wrap mt-24 grid items-center gap-12 md:mt-32 md:grid-cols-2 md:gap-16">
		<div class="flex flex-col gap-6" {@attach reveal}>
			<h2 class="display-lg">{data.cta.heading}</h2>
			<PortableText value={data.cta.text} class="prose-copy text-lg" />
			{#if data.cta.link}
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- CMS link -->
				<a href={data.cta.link.href} class="btn mt-2 self-start">{data.cta.link.label}</a>
			{/if}
		</div>
		<div {@attach revealImage}>
			<Picture
				image={data.cta.image}
				sizes="(min-width: 48rem) 45vw, 100vw"
				class="aspect-[4/5] max-h-[40rem]"
			/>
		</div>
	</section>
{/if}
