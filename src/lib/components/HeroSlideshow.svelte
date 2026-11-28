<script lang="ts">
	import Picture from './Picture.svelte';
	import type { ImageSet } from '#lib/types.ts';

	type Slide = { id: string; desktop: ImageSet; mobile: ImageSet | null; label: string };
	let { slides, interval = 6500 }: { slides: Slide[]; interval?: number } = $props();

	let current = $state(0);
	let previous = $state<number | null>(null);
	let playing = $state(true);
	let focused = $state(false);
	let reducedMotion = $state(false);

	const autoplay = $derived(playing && !reducedMotion && slides.length > 1);
	const paused = $derived(!autoplay || focused);

	function go(index: number) {
		const next = (index + slides.length) % slides.length;
		if (next === current) return;
		previous = current;
		current = next;
	}

	$effect(() => {
		const query = matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = query.matches;
		const update = () => (reducedMotion = query.matches);
		query.addEventListener('change', update);
		return () => query.removeEventListener('change', update);
	});

	// Pause while a keyboard user is inside the controls.
	function onfocusin(event: FocusEvent) {
		focused = (event.target as Element).matches(':focus-visible');
	}
	function onfocusout(event: FocusEvent) {
		const next = event.relatedTarget as Node | null;
		if (!next || !(event.currentTarget as Node).contains(next)) focused = false;
	}
	function onkeydown(event: KeyboardEvent) {
		if (event.key === 'ArrowRight') go(current + 1);
		if (event.key === 'ArrowLeft') go(current - 1);
	}

	let startX: number | null = null;
	function onpointerdown(event: PointerEvent) {
		if (event.pointerType !== 'mouse') startX = event.clientX;
	}
	function onpointerup(event: PointerEvent) {
		if (startX === null) return;
		const dx = event.clientX - startX;
		startX = null;
		if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
	}
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section
	class="hero relative h-[88svh] min-h-[30rem] overflow-hidden bg-ink text-white md:h-svh"
	aria-roledescription="carousel"
	aria-label="Rooms by Holly"
	{onfocusin}
	{onfocusout}
	{onkeydown}
	{onpointerdown}
	{onpointerup}
>
	<div class="absolute inset-0">
		{#each slides as slide, index (slide.id)}
			<div
				class="slide absolute inset-0"
				class:is-current={index === current}
				class:is-previous={index === previous}
				role="group"
				aria-roledescription="slide"
				aria-label="{index + 1} of {slides.length}: {slide.label}"
				aria-hidden={index !== current}
				inert={index !== current}
			>
				<Picture
					image={slide.desktop}
					mobile={slide.mobile}
					priority={index === 0}
					class="h-full w-full"
				/>
			</div>
		{/each}
	</div>

	<div class="shade pointer-events-none absolute inset-0"></div>

	<div class="wrap absolute inset-x-0 bottom-0 z-10 flex items-center gap-4 pb-6 md:pb-8">
		<div class="markers flex flex-1 gap-2" role="group" aria-label="Choose a slide">
			{#each slides as slide, index (slide.id)}
				<button
					type="button"
					class="marker"
					aria-label="Show slide {index + 1}"
					aria-current={index === current ? 'true' : undefined}
					onclick={() => go(index)}
				>
					{#if index === current}
						{#key current}
							<span
								class="fill"
								class:is-auto={autoplay}
								class:is-paused={paused}
								style:--duration="{interval}ms"
								onanimationend={() => go(current + 1)}
							></span>
						{/key}
					{/if}
				</button>
			{/each}
		</div>
		<button
			type="button"
			class="control"
			onclick={() => (playing = !playing)}
			aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
		>
			{#if playing}
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12" /></svg>
			{:else}
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path d="M8 5.5v13l10.5-6.5z" class="solid" />
				</svg>
			{/if}
		</button>
	</div>
</section>

<style>
	.slide {
		visibility: hidden;
	}
	.slide.is-previous {
		visibility: visible;
		z-index: 1;
		animation: fade-out 1.4s var(--ease-settle) both;
	}
	.slide.is-current {
		visibility: visible;
		z-index: 2;
		animation: fade-in 1.4s var(--ease-settle) both;
	}
	/* Holly's favourite: the photo slowly zooms out while it is on screen. */
	.slide.is-current :global(img) {
		animation: zoom-out 8s cubic-bezier(0.25, 0.1, 0.25, 1) both;
	}
	@keyframes fade-in {
		from {
			opacity: 0;
		}
	}
	@keyframes fade-out {
		to {
			opacity: 0;
		}
	}
	@keyframes zoom-out {
		from {
			scale: 1.08;
		}
		to {
			scale: 1;
		}
	}
	.shade {
		z-index: 3;
		background:
			linear-gradient(to bottom, rgb(20 18 15 / 0.45), transparent 28%),
			linear-gradient(to top, rgb(20 18 15 / 0.45), transparent 30%);
	}
	/* Dashed gallery markers: one short line per slide; the current one fills as it plays. */
	.marker {
		position: relative;
		flex: 0 1 3.5rem;
		height: 24px;
		cursor: pointer;
	}
	.marker::before {
		content: '';
		position: absolute;
		inset: 11px 0;
		background: rgb(255 255 255 / 0.45);
		transition: background-color 0.3s;
	}
	.marker:hover::before {
		background: rgb(255 255 255 / 0.8);
	}
	.marker[aria-current='true']::before {
		background: rgb(255 255 255 / 0.35);
	}
	.fill {
		position: absolute;
		inset: 11px 0;
		background: #fff;
		transform-origin: left;
	}
	.fill.is-auto {
		transform: scaleX(0);
		animation: fill var(--duration) linear both;
	}
	.fill.is-paused {
		animation-play-state: paused;
	}
	@keyframes fill {
		to {
			transform: scaleX(1);
		}
	}
	.control {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border: 1px solid rgb(255 255 255 / 0.5);
		border-radius: 999px;
		transition:
			border-color 0.3s,
			background-color 0.3s;
	}
	.control:hover {
		border-color: #fff;
		background: rgb(255 255 255 / 0.12);
	}
	.control:active {
		transform: scale(0.96);
	}
	.control svg {
		width: 18px;
		height: 18px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
	}
	.control .solid {
		fill: currentColor;
		stroke: none;
	}
	@media (prefers-reduced-motion: reduce) {
		.slide.is-current,
		.slide.is-previous,
		.slide.is-current :global(img) {
			animation: none;
		}
	}
</style>
