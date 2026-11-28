<script lang="ts">
	import { resolve } from '$app/paths';
	import Picture from './Picture.svelte';
	import { revealImage } from '#lib/reveal.ts';
	import type { ImageSet } from '#lib/types.ts';

	type Props = {
		title: string;
		slug: string;
		location?: string | null;
		cover: ImageSet | null;
		linkLabel?: string;
	};
	let { title, slug, location, cover, linkLabel = 'view project' }: Props = $props();
</script>

<article class="group relative flex flex-col gap-4">
	<div class="overflow-hidden" {@attach revealImage}>
		<Picture
			image={cover}
			sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 100vw"
			class="aspect-[3/4]"
			imgClass="transition-transform duration-[1200ms] ease-[var(--ease-settle)] group-hover:scale-[1.035]"
		/>
	</div>
	<div class="flex flex-col gap-1">
		<h3 class="font-display text-2xl">
			<a href={resolve('/(site)/portfolio/[slug]', { slug })} class="after:absolute after:inset-0">
				{title}
			</a>
		</h3>
		{#if location}<p class="text-sm text-muted">{location}</p>{/if}
		<span
			class="link-wipe mt-2 self-start text-[0.78rem] font-medium tracking-[0.18em] uppercase group-hover:bg-[length:100%_1px] group-hover:bg-[position:0%_100%]"
			aria-hidden="true"
		>
			{linkLabel}
		</span>
	</div>
</article>
