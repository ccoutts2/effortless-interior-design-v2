<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title
		>{page.status === 404 ? 'Page not found' : 'Something went wrong'} | Effortless Interior Design</title
	>
	<meta name="robots" content="noindex" />
</svelte:head>

<main id="main" class="wrap grid min-h-svh place-items-center py-24 text-center">
	<div class="flex max-w-lg flex-col items-center gap-6">
		<p class="eyebrow">Error {page.status}</p>
		<h1 class="text-4xl md:text-5xl">
			{page.status === 404 ? 'This room doesn’t exist.' : 'Something went wrong.'}
		</h1>
		<p class="text-muted">
			{page.status === 404
				? 'The page may have moved when the site was redesigned.'
				: 'Please try again in a moment.'}
		</p>
		<a
			class="border-b border-ink pb-1 text-sm tracking-[0.2em] uppercase transition-colors hover:border-rose hover:text-rose"
			href={resolve('/(site)')}
		>
			Back to the home page
		</a>
	</div>
</main>
