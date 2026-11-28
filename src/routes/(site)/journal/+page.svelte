<script lang="ts">
	import { resolve } from '$app/paths';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { formatLongDate } from '#lib/format.ts';
	import { reveal, revealImage } from '#lib/reveal.ts';

	let { data } = $props();
</script>

<Seo
	title={data.page?.seo?.title ?? 'Journal | Effortless Interior Design'}
	description={data.page?.seo?.description ??
		'Essays and notes from Holly Lomax on what makes a home.'}
/>

<PageHeader
	eyebrow={data.page?.eyebrow ?? 'Journal'}
	heading={data.page?.heading ?? 'Notes on what makes a home'}
/>

<section class="wrap grid gap-14 md:grid-cols-2 md:gap-x-10 md:gap-y-20">
	{#each data.posts as post, i (post.slug)}
		<article
			class="group relative flex flex-col gap-4 {i === 0
				? 'md:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-10'
				: ''}"
			{@attach reveal}
		>
			<div class="overflow-hidden" {@attach revealImage}>
				<Picture
					image={post.cover}
					sizes={i === 0 ? '(min-width: 48rem) 50vw, 100vw' : '(min-width: 48rem) 45vw, 100vw'}
					class="aspect-[4/3]"
					imgClass="transition-transform duration-[1200ms] group-hover:scale-[1.035]"
					priority={i === 0}
				/>
			</div>
			<div class="flex flex-col gap-3">
				<p class="eyebrow">
					{[post.category, formatLongDate(post.publishedAt)].filter(Boolean).join(' · ')}
				</p>
				<h2 class={i === 0 ? 'display-lg' : 'display-md'}>
					<a
						href={resolve('/(site)/journal/[slug]', { slug: post.slug })}
						class="after:absolute after:inset-0"
					>
						{post.title}
					</a>
				</h2>
				{#if post.excerpt}<p class="text-muted">{post.excerpt}</p>{/if}
				<span
					class="link-wipe self-start text-[0.78rem] font-medium tracking-[0.18em] uppercase group-hover:bg-[length:100%_1px] group-hover:bg-[position:0%_100%]"
					aria-hidden="true"
				>
					Read
				</span>
			</div>
		</article>
	{/each}
</section>
