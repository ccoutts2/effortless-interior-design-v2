<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import PortableText from '#lib/components/PortableText.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { reveal, revealImage } from '#lib/reveal.ts';

	let { data } = $props();
	const p = $derived(data.page);
	let joined = $state(false);
</script>

<Seo
	title={p.seo?.title ??
		`${p.heading}: monthly interior design membership | Effortless Interior Design`}
	description={p.seo?.description ??
		'A monthly membership with a live Q&A, a recorded masterclass and a growing library of ideas for a layered, lived-in home.'}
/>

<PageHeader eyebrow={p.eyebrow} heading={p.heading}>
	{#if p.status}<p class="eyebrow mt-2 text-rose">{p.status}</p>{/if}
</PageHeader>

<section class="wrap grid gap-12 md:grid-cols-12 md:gap-10">
	<div class="md:col-span-5" {@attach revealImage}>
		<Picture image={p.image} sizes="(min-width: 48rem) 40vw, 100vw" class="aspect-[3/4]" />
	</div>
	<div class="flex flex-col gap-10 md:col-span-6 md:col-start-7" {@attach reveal}>
		<PortableText value={p.intro} class="lead prose-copy" />

		{#if p.features?.length}
			<ul class="grid gap-6 sm:grid-cols-3">
				{#each p.features as feature (feature._key)}
					<li class="flex flex-col gap-2 border-t border-ink pt-4">
						<h2 class="font-display text-xl">{feature.title}</h2>
						<p class="text-sm text-muted">{feature.body}</p>
					</li>
				{/each}
			</ul>
		{/if}

		<form
			id="waitlist"
			class="flex flex-col gap-6 border-t border-line pt-8"
			onsubmit={(event) => {
				// Mailchimp waitlist is connected in Phase 5.
				event.preventDefault();
				joined = true;
			}}
		>
			<h2 class="eyebrow">{p.waitlistLabel ?? 'Join the waitlist'}</h2>
			<div class="grid gap-6 sm:grid-cols-2">
				<label class="flex flex-col gap-2" for="waitlist-name">
					<span class="eyebrow">First name</span>
					<input
						id="waitlist-name"
						name="firstName"
						autocomplete="given-name"
						required
						class="border-b border-ink/60 bg-transparent py-2 outline-none focus-visible:border-rose"
					/>
				</label>
				<label class="flex flex-col gap-2" for="waitlist-email">
					<span class="eyebrow">Email</span>
					<input
						id="waitlist-email"
						name="email"
						type="email"
						autocomplete="email"
						required
						class="border-b border-ink/60 bg-transparent py-2 outline-none focus-visible:border-rose"
					/>
				</label>
			</div>
			<div class="flex flex-wrap items-center gap-6">
				<button type="submit" class="btn btn-solid">
					{p.waitlistLabel ?? 'Join the waitlist'}
				</button>
				<p class="text-sm text-muted" aria-live="polite">
					{joined ? 'Thank you. The waitlist opens shortly.' : (p.waitlistNote ?? '')}
				</p>
			</div>
		</form>
	</div>
</section>
