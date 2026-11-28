<script lang="ts">
	import type { CustomBlockComponentProps } from '@portabletext/svelte';
	import Picture from '../Picture.svelte';
	import type { ImageSet } from '#lib/types.ts';

	type Figure = { _type: 'figure'; image: ImageSet | null };
	// The renderer passes everything inside a single `portableText` prop.
	let { portableText }: { portableText: CustomBlockComponentProps<Figure> } = $props();
	const image = $derived(portableText.value.image);
</script>

{#if image}
	<figure class="my-10">
		<Picture {image} sizes="(min-width: 64rem) 50rem, 100vw" />
		{#if image.caption}
			<figcaption class="mt-3 text-sm text-muted">{image.caption}</figcaption>
		{/if}
	</figure>
{/if}
