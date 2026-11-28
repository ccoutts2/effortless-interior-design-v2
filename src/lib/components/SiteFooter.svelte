<script lang="ts">
	import Logo from './Logo.svelte';
	import { navLeft, navRight } from '#lib/site.ts';

	type Props = {
		membershipName: string;
		email: string;
		instagram?: string | null;
		extraNav?: { title: string; slug: string }[] | null;
	};
	let { membershipName, email, instagram, extraNav }: Props = $props();
	const year = new Date().getFullYear();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- static site paths and CMS pages -->
<footer class="bg-gold text-ink">
	<div class="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-20">
		<div class="flex flex-col gap-5">
			<Logo class="w-48" />
			<a href="mailto:{email}" class="link-wipe self-start text-sm">{email}</a>
		</div>
		<nav aria-label="Services" class="flex flex-col gap-3 text-sm">
			<p class="eyebrow text-ink/70">Services</p>
			<a href="/on-site-interior-design" class="link-wipe self-start">On Site Design</a>
			<a href="/remote-interior-design" class="link-wipe self-start">Remote Design</a>
			<a href="/home-schooled" class="link-wipe self-start">{membershipName}</a>
		</nav>
		<nav aria-label="Studio" class="flex flex-col gap-3 text-sm">
			<p class="eyebrow text-ink/70">Studio</p>
			{#each [navLeft[0], navLeft[1], navRight(membershipName)[1], navRight(membershipName)[2]] as item (item.href)}
				<a href={item.href} class="link-wipe self-start">{item.label}</a>
			{/each}
			{#each extraNav ?? [] as item (item.slug)}
				<a href="/{item.slug}" class="link-wipe self-start">{item.title}</a>
			{/each}
		</nav>
		<div class="flex flex-col gap-3 text-sm">
			<p class="eyebrow text-ink/70">Follow</p>
			{#if instagram}
				<a href={instagram} class="link-wipe self-start" rel="noopener" target="_blank">
					Instagram
				</a>
			{/if}
			<a href="/privacy" class="link-wipe self-start">Privacy Policy</a>
			<a href="/terms" class="link-wipe self-start">Terms and Conditions</a>
		</div>
	</div>
	<div class="wrap border-t border-ink/15 py-6 text-xs text-ink/75">
		<p>Copyright © {year} Effortless Interior Design - All Rights Reserved.</p>
	</div>
</footer>
<!-- eslint-enable svelte/no-navigation-without-resolve -->
