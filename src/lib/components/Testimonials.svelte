<script lang="ts">
	type Testimonial = {
		_id: string;
		headline?: string | null;
		quote: string;
		name: string;
		location?: string | null;
		service?: string | null;
	};
	let { items, heading }: { items: Testimonial[]; heading?: string | null } = $props();

	let index = $state(0);
	const current = $derived(items[index]);
	const go = (step: number) => (index = (index + step + items.length) % items.length);
	const who = (t: Testimonial) => [t.name, t.location ?? t.service].filter(Boolean).join(', ');
</script>

{#if items.length}
	<section class="bg-panel" aria-roledescription="carousel" aria-labelledby="testimonials-heading">
		<div class="wrap flex flex-col items-center gap-10 py-20 text-center md:py-28">
			<h2 id="testimonials-heading" class="eyebrow">{heading ?? 'Client Testimonials'}</h2>
			{#key index}
				<figure class="quote flex max-w-3xl flex-col items-center gap-6" aria-live="polite">
					<blockquote class="flex flex-col gap-5">
						{#if current.headline}
							<p class="display-md">“{current.headline}</p>
							<p class="text-lg leading-relaxed">{current.quote}”</p>
						{:else}
							<p class="lead">“{current.quote}”</p>
						{/if}
					</blockquote>
					<figcaption class="text-[0.78rem] font-medium tracking-[0.18em] text-muted uppercase">
						{who(current)}
					</figcaption>
				</figure>
			{/key}
			{#if items.length > 1}
				<div class="flex items-center gap-4">
					<button
						type="button"
						class="arrow"
						aria-label="Previous testimonial"
						onclick={() => go(-1)}
					>
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
					</button>
					<span class="text-sm text-muted tabular-nums" aria-hidden="true">
						{index + 1} / {items.length}
					</span>
					<button type="button" class="arrow" aria-label="Next testimonial" onclick={() => go(1)}>
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
					</button>
				</div>
			{/if}
		</div>
	</section>
{/if}

<style>
	.quote {
		animation: settle 0.7s var(--ease-settle) both;
	}
	@keyframes settle {
		from {
			opacity: 0;
			translate: 0 0.75rem;
		}
	}
	.arrow {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border: 1px solid var(--color-ink);
		border-radius: 999px;
		transition:
			background-color 0.3s,
			color 0.3s;
	}
	.arrow:hover {
		background: var(--color-ink);
		color: var(--color-ground);
	}
	.arrow:active {
		transform: scale(0.96);
	}
	.arrow svg {
		width: 18px;
		height: 18px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
	}
	@media (prefers-reduced-motion: reduce) {
		.quote {
			animation: none;
		}
	}
</style>
