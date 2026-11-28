<script lang="ts">
	import { PortableText } from '@portabletext/svelte';
	import Figure from './portable/Figure.svelte';
	import LinkMark from './portable/LinkMark.svelte';

	type Props = { value: unknown[] | null | undefined; class?: string };
	let { value, class: className = 'prose-copy' }: Props = $props();
</script>

{#if value?.length}
	<div class="portable {className}">
		<PortableText
			value={value as never}
			components={{ types: { figure: Figure }, marks: { link: LinkMark } }}
		/>
	</div>
{/if}

<style>
	.portable :global(h2) {
		font-family: var(--font-display);
		font-size: clamp(1.6rem, 2.6vw, 2.1rem);
		line-height: 1.15;
		margin-top: 2em;
	}

	.portable :global(h3) {
		font-family: var(--font-display);
		font-size: 1.4rem;
		margin-top: 1.6em;
	}

	.portable :global(blockquote) {
		font-family: var(--font-display);
		font-size: 1.35rem;
		line-height: 1.45;
		border-left: 1px solid var(--color-rose);
		padding-left: 1.25rem;
	}

	.portable :global(ul) {
		list-style: disc;
		padding-left: 1.25rem;
	}

	.portable :global(ol) {
		list-style: decimal;
		padding-left: 1.25rem;
	}

	.portable :global(li + li) {
		margin-top: 0.4em;
	}
</style>
