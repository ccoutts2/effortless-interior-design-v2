<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { isCurrent, navLeft, navRight } from '#lib/site.ts';

	let { open = $bindable(false), membershipName }: { open: boolean; membershipName: string } =
		$props();

	const items = $derived([{ href: '/', label: 'Home' }, ...navLeft, ...navRight(membershipName)]);
	let panel = $state<HTMLElement>();

	afterNavigate(() => (open = false));

	// Lock page scroll, move focus into the menu, close on Escape, keep Tab inside.
	$effect(() => {
		if (!open || !panel) return;
		const previous = document.activeElement as HTMLElement | null;
		document.documentElement.style.overflow = 'hidden';
		panel.querySelector<HTMLElement>('a')?.focus();

		const onkeydown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') open = false;
			if (event.key !== 'Tab' || !panel) return;
			const focusable = [...panel.querySelectorAll<HTMLElement>('a, button')];
			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		};
		document.addEventListener('keydown', onkeydown);
		return () => {
			document.removeEventListener('keydown', onkeydown);
			document.documentElement.style.overflow = '';
			previous?.focus();
		};
	});
</script>

{#if open}
	<!-- eslint-disable svelte/no-navigation-without-resolve -- static site paths -->
	<div
		id="mobile-menu"
		bind:this={panel}
		class="menu fixed inset-0 z-30 flex flex-col bg-ground px-[clamp(1.25rem,5vw,4rem)] pt-28 pb-10 lg:hidden"
		role="dialog"
		aria-modal="true"
		aria-label="Menu"
	>
		<nav aria-label="Mobile">
			<ul class="flex flex-col gap-1">
				{#each items as item, i (item.href)}
					<li style:--i={i}>
						<a
							href={item.href}
							class="item block py-2 font-display text-[clamp(1.9rem,8vw,2.6rem)] leading-tight"
							aria-current={isCurrent(page.url.pathname, item.href) && item.href !== '/'
								? 'page'
								: page.url.pathname === '/' && item.href === '/'
									? 'page'
									: undefined}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
		<p class="mt-auto text-sm text-muted">info@effortlessinteriordesign.com</p>
	</div>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{/if}

<style>
	.menu {
		animation: menu-in 0.5s var(--ease-settle) both;
	}

	.menu li {
		animation: item-in 0.6s var(--ease-settle) both;
		animation-delay: calc(80ms + var(--i) * 40ms);
	}

	.item[aria-current='page'] {
		color: var(--color-rose);
	}

	@keyframes menu-in {
		from {
			opacity: 0;
		}
	}

	@keyframes item-in {
		from {
			opacity: 0;
			translate: 0 0.75rem;
		}
	}
</style>
