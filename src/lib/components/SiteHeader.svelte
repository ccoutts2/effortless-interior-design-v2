<script lang="ts">
	import { page } from '$app/state';
	import Logo from './Logo.svelte';
	import MobileMenu from './MobileMenu.svelte';
	import { isCurrent, navLeft, navRight } from '#lib/site.ts';

	type Props = { membershipName: string; overlay?: boolean };
	let { membershipName, overlay = false }: Props = $props();

	let scrolled = $state(false);
	let menuOpen = $state(false);
	const right = $derived(navRight(membershipName));
	// White over the hero photo until the visitor scrolls past the top.
	const light = $derived(overlay && !scrolled && !menuOpen);

	$effect(() => {
		const update = () => (scrolled = window.scrollY > 60);
		update();
		window.addEventListener('scroll', update, { passive: true });
		return () => window.removeEventListener('scroll', update);
	});
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- nav hrefs are static site paths -->
<header
	class="header fixed inset-x-0 top-0 z-40 transition-[background-color,color,border-color,padding] duration-500"
	class:is-light={light}
	class:is-solid={!light}
>
	<div
		class="wrap grid grid-cols-[1fr_auto] items-center gap-6 py-4 lg:grid-cols-[1fr_auto_1fr] lg:py-5"
	>
		<nav aria-label="Primary" class="hidden lg:block">
			<ul class="flex gap-7 text-[0.78rem] font-medium tracking-[0.18em] uppercase">
				{#each navLeft as item (item.href)}
					<li>
						<a
							href={item.href}
							class="link-wipe py-1"
							aria-current={isCurrent(page.url.pathname, item.href) ? 'page' : undefined}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<a href="/" class="logo-link block" aria-label="Effortless Interior Design, home">
			<Logo class="w-40 sm:w-48 lg:w-52" />
		</a>

		<nav aria-label="Secondary" class="hidden justify-self-end lg:block">
			<ul class="flex gap-7 text-[0.78rem] font-medium tracking-[0.18em] uppercase">
				{#each right as item (item.href)}
					<li>
						<a
							href={item.href}
							class="link-wipe py-1"
							aria-current={isCurrent(page.url.pathname, item.href) ? 'page' : undefined}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<button
			type="button"
			class="menu-button justify-self-end text-[0.78rem] font-medium tracking-[0.18em] uppercase lg:hidden"
			aria-expanded={menuOpen}
			aria-controls="mobile-menu"
			onclick={() => (menuOpen = !menuOpen)}
		>
			{menuOpen ? 'Close' : 'Menu'}
		</button>
	</div>
</header>
<!-- eslint-enable svelte/no-navigation-without-resolve -->

<MobileMenu bind:open={menuOpen} {membershipName} />

<style>
	.header.is-light {
		color: #fff;
		background: linear-gradient(rgb(20 18 15 / 0.45), transparent);
	}

	.header.is-solid {
		color: var(--color-ink);
		background: var(--color-ground);
		border-bottom: 1px solid var(--color-line);
	}

	.logo-link {
		justify-self: start;
	}

	@media (min-width: 64rem) {
		.logo-link {
			justify-self: center;
		}
	}

	.menu-button {
		min-height: 44px;
		min-width: 44px;
	}
</style>
