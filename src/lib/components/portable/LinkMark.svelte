<script lang="ts">
	import type { MarkComponentProps } from '@portabletext/svelte';
	import type { Snippet } from 'svelte';

	let {
		portableText,
		children
	}: { portableText: MarkComponentProps<{ href?: string }>; children: Snippet } = $props();
	const href = $derived(portableText.value?.href ?? '#');
	const external = $derived(/^https?:\/\//.test(href));
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- links written in the CMS -->
<a
	{href}
	class="link-inline"
	target={external ? '_blank' : undefined}
	rel={external ? 'noopener' : undefined}
>
	{@render children()}
</a>
<!-- eslint-enable svelte/no-navigation-without-resolve -->
