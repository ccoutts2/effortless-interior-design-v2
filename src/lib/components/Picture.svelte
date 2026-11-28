<script lang="ts">
	import type { ImageSet } from '#lib/types.ts';

	type Props = {
		image: ImageSet | null | undefined;
		/** Optional portrait crop shown on phones (art direction). */
		mobile?: ImageSet | null;
		sizes?: string;
		class?: string;
		imgClass?: string;
		priority?: boolean;
	};
	let {
		image,
		mobile = null,
		sizes = '100vw',
		class: className = '',
		imgClass = '',
		priority = false
	}: Props = $props();
</script>

{#if image}
	<picture
		class="block {className}"
		style:background-image={image.lqip ? `url(${image.lqip})` : undefined}
		style:background-size="cover"
	>
		{#if mobile}
			<source
				media="(max-width: 47.99rem)"
				srcset={mobile.srcset}
				{sizes}
				width={mobile.width}
				height={mobile.height}
			/>
		{/if}
		<img
			src={image.src}
			srcset={image.srcset}
			{sizes}
			width={image.width}
			height={image.height}
			alt={image.alt}
			loading={priority ? 'eager' : 'lazy'}
			fetchpriority={priority ? 'high' : 'auto'}
			decoding="async"
			class="h-full w-full object-cover {imgClass}"
		/>
	</picture>
{/if}
