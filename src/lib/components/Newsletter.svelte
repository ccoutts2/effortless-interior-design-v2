<script lang="ts">
	import { reveal } from '#lib/reveal.ts';

	let { heading }: { heading: string } = $props();
	let submitted = $state(false);
</script>

<section class="wrap" aria-labelledby="newsletter-heading">
	<div
		class="grid gap-8 border-y border-line py-12 md:grid-cols-[1.2fr_1fr] md:items-end md:py-16"
		{@attach reveal}
	>
		<h2 id="newsletter-heading" class="display-md max-w-2xl">{heading}</h2>
		<form
			class="flex flex-col gap-3"
			method="POST"
			action="/api/subscribe"
			onsubmit={(event) => {
				// Wired to Mailchimp in Phase 5.
				event.preventDefault();
				submitted = true;
			}}
		>
			<div class="flex border-b border-ink">
				<label for="newsletter-email" class="sr-only">Email address</label>
				<input
					id="newsletter-email"
					name="email"
					type="email"
					required
					autocomplete="email"
					placeholder="Email address"
					class="min-w-0 flex-1 bg-transparent py-3 text-base outline-none placeholder:text-muted"
				/>
				<button
					type="submit"
					class="link-wipe px-1 text-[0.78rem] font-medium tracking-[0.18em] uppercase"
				>
					Sign up
				</button>
			</div>
			<p class="min-h-5 text-xs text-muted" aria-live="polite">
				{submitted
					? 'Thank you. Sign-ups open shortly.'
					: 'One email a month. Unsubscribe at any time.'}
			</p>
		</form>
	</div>
</section>
