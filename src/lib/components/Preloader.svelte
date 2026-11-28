<script lang="ts">
	import Logo from './Logo.svelte';

	/**
	 * Home page intro, once per visit:
	 *   1. background colour only (0.6s)
	 *   2. the wordmark draws in left to right (1.4s), then holds (0.5s)
	 *   3. the panel slides up to reveal the page (0.9s)
	 * The overlay and the hidden logo are painted by critical CSS in app.html, and an inline script
	 * there decides before first paint whether to play (skipped for repeat visits, reduced motion,
	 * crawlers and visitors without JavaScript), so the page never flashes first.
	 */
	const BLANK = 600;
	const DRAW = 1400;
	const HOLD = 500;
	const LIFT = 900;

	let phase = $state<'blank' | 'draw' | 'lift' | 'done'>('blank');

	$effect(() => {
		if (document.documentElement.dataset.intro !== 'play') {
			phase = 'done';
			return;
		}
		const timers = [
			setTimeout(() => (phase = 'draw'), BLANK),
			setTimeout(() => (phase = 'lift'), BLANK + DRAW + HOLD),
			setTimeout(
				() => {
					phase = 'done';
					document.documentElement.dataset.intro = 'done';
				},
				BLANK + DRAW + HOLD + LIFT
			)
		];
		return () => timers.forEach(clearTimeout);
	});
</script>

{#if phase !== 'done'}
	<div
		class="eid-preloader"
		aria-hidden="true"
		style:clip-path={phase === 'lift' ? 'inset(0 0 100% 0)' : 'inset(0 0 0 0)'}
		style:transition="clip-path {LIFT}ms cubic-bezier(0.7, 0, 0.2, 1)"
	>
		<div
			class="eid-draw w-[min(20rem,64vw)]"
			style:clip-path={phase === 'blank' ? undefined : 'inset(0 0 0 0)'}
			style:transition="clip-path {DRAW}ms cubic-bezier(0.65, 0, 0.35, 1)"
		>
			<Logo />
		</div>
	</div>
{/if}
