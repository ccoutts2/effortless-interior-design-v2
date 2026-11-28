<script lang="ts">
	import PageHeader from './PageHeader.svelte';
	import PortableText from './PortableText.svelte';
	import Seo from './Seo.svelte';
	import { formatLongDate } from '#lib/format.ts';

	type Props = {
		doc: {
			title: string;
			updatedAt?: string;
			body: unknown[];
			seo?: { title?: string; description?: string } | null;
		};
	};
	let { doc }: Props = $props();
</script>

<Seo
	title={doc.seo?.title ?? `${doc.title} | Effortless Interior Design`}
	description={doc.seo?.description}
/>

<PageHeader heading={doc.title}>
	{#if doc.updatedAt}<p class="text-sm text-muted">
			Last updated {formatLongDate(doc.updatedAt)}
		</p>{/if}
</PageHeader>

<div class="wrap">
	<PortableText value={doc.body} class="prose-copy" />
</div>
