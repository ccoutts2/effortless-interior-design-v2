<script lang="ts">
	import { resolve } from '$app/paths';
	import Picture from '#lib/components/Picture.svelte';
	import PortableText from '#lib/components/PortableText.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { formatLongDate } from '#lib/format.ts';
	import { reveal } from '#lib/reveal.ts';

	let { data } = $props();
	const p = $derived(data.post);
</script>

<Seo
	title={p.seo?.title ?? `${p.title} | Journal | Effortless Interior Design`}
	description={p.seo?.description ?? p.excerpt}
	image={p.ogImage}
/>

<article>
	<header class="wrap pt-36 pb-12 md:pt-48 md:pb-16">
		<div class="mx-auto flex max-w-3xl flex-col gap-6 text-center" {@attach reveal}>
			<a
				href={resolve('/(site)/journal')}
				class="link-wipe self-center text-[0.78rem] font-medium tracking-[0.18em] uppercase"
			>
				← Journal
			</a>
			<p class="eyebrow">
				{[p.category, formatLongDate(p.publishedAt)].filter(Boolean).join(' · ')}
			</p>
			<h1 class="display-xl">{p.title}</h1>
			{#if p.excerpt}<p class="lead text-muted">{p.excerpt}</p>{/if}
		</div>
	</header>
	<div class="wrap">
		<Picture image={p.cover} sizes="100vw" class="mx-auto aspect-[3/2] max-w-6xl" priority />
	</div>
	<div class="wrap mt-16 md:mt-24">
		<PortableText value={p.body} class="prose-copy mx-auto text-lg" />
	</div>
</article>

{#if p.more.length}
	<section class="wrap mt-24 md:mt-32" aria-labelledby="more-posts">
		<h2 id="more-posts" class="display-md border-t border-line pt-12">More from the journal</h2>
		<div class="mt-10 grid gap-12 md:grid-cols-2">
			{#each p.more as post (post.slug)}
				<article class="group relative flex flex-col gap-4">
					<div class="overflow-hidden">
						<Picture
							image={post.cover}
							sizes="(min-width: 48rem) 45vw, 100vw"
							class="aspect-[4/3]"
							imgClass="transition-transform duration-[1200ms] group-hover:scale-[1.035]"
						/>
					</div>
					<p class="eyebrow">{formatLongDate(post.publishedAt)}</p>
					<h3 class="display-md">
						<a
							href={resolve('/(site)/journal/[slug]', { slug: post.slug })}
							class="after:absolute after:inset-0"
						>
							{post.title}
						</a>
					</h3>
				</article>
			{/each}
		</div>
	</section>
{/if}
