<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import logo from '#lib/assets/logo.svg';

	let { data, children } = $props();

	const links = [
		{ route: '/(admin)/admin', href: '/admin', label: 'Overview' },
		{ route: '/(admin)/admin/enquiries', href: '/admin/enquiries', label: 'Enquiries' },
		{ route: '/(admin)/admin/subscribers', href: '/admin/subscribers', label: 'Subscribers' }
	] as const;

	const isCurrent = (href: string) =>
		href === '/admin' ? page.url.pathname === '/admin' : page.url.pathname.startsWith(href);
</script>

<svelte:head>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="min-h-svh bg-ground">
	<header class="border-b border-line">
		<div class="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
			<a href={resolve('/(admin)/admin')} class="block w-36" aria-label="Admin overview">
				<img src={logo} alt="" width="144" height="42" />
			</a>
			<nav aria-label="Admin" class="order-3 flex w-full gap-6 text-sm sm:order-none sm:w-auto">
				{#each links as link (link.href)}
					<a
						href={resolve(link.route)}
						aria-current={isCurrent(link.href) ? 'page' : undefined}
						class="border-b border-transparent py-2 transition-colors hover:border-ink aria-[current=page]:border-ink"
					>
						{link.label}
					</a>
				{/each}
				{#if data.studioUrl}
					<a
						href={data.studioUrl}
						target="_blank"
						rel="noopener"
						class="py-2 text-muted hover:text-ink"
					>
						Content (Sanity) ↗
					</a>
				{/if}
			</nav>
			<form method="POST" action="/admin/sign-out" class="flex items-center gap-4 text-sm">
				<span class="hidden text-muted md:inline">{data.user.email}</span>
				<button
					type="submit"
					class="min-h-10 border border-ink px-4 transition-colors hover:bg-ink hover:text-ground"
				>
					Sign out
				</button>
			</form>
		</div>
	</header>
	<main id="main" class="wrap py-10">
		{@render children()}
	</main>
</div>
