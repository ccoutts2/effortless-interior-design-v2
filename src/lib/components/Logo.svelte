<script lang="ts">
	import logo from '#lib/assets/logo.svg';

	/** Holly's wordmark, drawn in the current text colour (white over photos, ink elsewhere). */
	let { class: className = '' }: { class?: string } = $props();
</script>

<span
	role="img"
	aria-label="Effortless Interior Design"
	class="logo block aspect-[1680/489] bg-current {className}"
	style:--logo="url({logo})"
></span>

<style>
	.logo {
		mask: var(--logo) center / contain no-repeat;
		-webkit-mask: var(--logo) center / contain no-repeat;
	}
</style>
