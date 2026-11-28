<script lang="ts">
	import type { ImageSet } from '#lib/types.ts';

	type Item = { _id: string; publication: string; url?: string | null; logo: ImageSet | null };
	let { items, heading }: { items: Item[]; heading?: string | null } = $props();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- external press articles -->
{#if items.length}
	<section class="wrap" aria-labelledby="press-heading">
		<div
			class="flex flex-col items-center gap-8 border-y border-line py-12 md:flex-row md:justify-between md:py-14"
		>
			<h2 id="press-heading" class="eyebrow">{heading ?? 'As featured in'}</h2>
			<ul class="flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
				{#each items as item (item._id)}
					<li>
						{#if item.url}
							<a
								href={item.url}
								target="_blank"
								rel="noopener"
								class="block opacity-80 transition-opacity hover:opacity-100"
							>
								{@render logo(item)}
							</a>
						{:else}
							<div class="opacity-80">{@render logo(item)}</div>
						{/if}
					</li>
				{/each}
			</ul>
		</div>
	</section>
{/if}
<!-- eslint-enable svelte/no-navigation-without-resolve -->

{#snippet logo(item: Item)}
	{#if item.logo}
		<img
			src={item.logo.src}
			alt={item.publication}
			width={item.logo.width}
			height={item.logo.height}
			class="h-9 w-auto md:h-11"
			loading="lazy"
		/>
	{:else}
		<span class="font-display text-2xl">{item.publication}</span>
	{/if}
{/snippet}
