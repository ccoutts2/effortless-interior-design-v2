<script lang="ts">
	import { reveal } from '#lib/reveal.ts';

	type Props = { eyebrow?: string | null; heading: string; children?: import('svelte').Snippet };
	let { eyebrow, heading, children }: Props = $props();
</script>

<header class="wrap pt-36 pb-12 md:pt-48 md:pb-16">
	<div class="flex max-w-4xl flex-col gap-5" {@attach reveal}>
		{#if eyebrow}<p class="eyebrow">{eyebrow}</p>{/if}
		<h1 class="display-xl">{heading}</h1>
		{@render children?.()}
	</div>
</header>
