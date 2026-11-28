<script lang="ts">
	import logo from '#lib/assets/logo.svg';
</script>

<svelte:head>
	<title>Effortless Interior Design | Holly Lomax, British interior designer</title>
	<meta
		name="description"
		content="Thoughtfully layered interiors for those who want their homes to feel relaxed and personal. On site and remote interior design across the UK and USA."
	/>
</svelte:head>

<main id="main" class="wrap grid min-h-svh place-items-center py-24 text-center">
	<div class="flex max-w-xl flex-col items-center gap-8">
		<img src={logo} alt="Effortless Interior Design" width="320" height="93" class="w-64 md:w-80" />
		<p class="eyebrow">British interior designer · UK &amp; USA</p>
		<h1 class="text-4xl leading-tight md:text-5xl">
			Thoughtfully layered interiors for those who want their homes to feel relaxed and personal.
		</h1>
		<p class="text-muted">Our new website is on its way.</p>
		<a
			class="max-w-full border-b border-ink pb-1 text-xs tracking-[0.12em] [overflow-wrap:anywhere] uppercase transition-colors hover:border-rose hover:text-rose sm:text-sm sm:tracking-[0.2em]"
			href="mailto:info@effortlessinteriordesign.com"
		>
			info@effortlessinteriordesign.com
		</a>
	</div>
</main>
