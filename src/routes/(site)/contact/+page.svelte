<script lang="ts">
	import EnquiryForm from '#lib/components/EnquiryForm.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PortableText from '#lib/components/PortableText.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { page } from '$app/state';
	import { reveal } from '#lib/reveal.ts';

	let { data } = $props();
	const p = $derived(data.page);
	const email = $derived(page.data.settings?.email ?? 'info@effortlessinteriordesign.com');
</script>

<Seo
	title={p.seo?.title ?? 'Contact | Effortless Interior Design'}
	description={p.seo?.description ??
		'Tell Holly about your project: on site or remote interior design across the UK and USA.'}
/>

<PageHeader eyebrow={p.eyebrow} heading={p.heading} />

<section class="wrap grid gap-12 md:grid-cols-12">
	<div class="flex flex-col gap-8 md:col-span-4" {@attach reveal}>
		<PortableText value={p.intro} class="prose-copy text-lg" />
		<div class="flex flex-col gap-2 border-t border-line pt-6">
			<p class="eyebrow">Email</p>
			<a href="mailto:{email}" class="link-wipe self-start text-lg break-all">{email}</a>
		</div>
	</div>
	<div class="md:col-span-7 md:col-start-6">
		<EnquiryForm type="general" id="contact" />
	</div>
</section>
