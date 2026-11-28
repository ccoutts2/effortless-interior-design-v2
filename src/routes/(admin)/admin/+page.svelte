<script lang="ts">
	import { resolve } from '$app/paths';
	import { enquiryTypeLabel, formatDate } from '#lib/admin-format.ts';

	let { data } = $props();
	const stats = $derived([
		{ label: 'New enquiries', value: data.stats.newEnquiries, href: '/admin/enquiries?status=new' },
		{ label: 'All enquiries', value: data.stats.totalEnquiries, href: '/admin/enquiries' },
		{ label: 'Subscribers', value: data.stats.subscribers, href: '/admin/subscribers' },
		{
			label: 'Home Schooled waitlist',
			value: data.stats.waitlist,
			href: '/admin/subscribers?tag=home-schooled-waitlist'
		}
	]);
</script>

<svelte:head><title>Overview | Studio admin</title></svelte:head>

<h1 class="text-4xl">Overview</h1>

<ul class="mt-8 grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
	{#each stats as stat (stat.label)}
		<li class="bg-ground">
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- query string or external link -->
			<a href={stat.href} class="flex flex-col gap-2 p-5 transition-colors hover:bg-panel">
				<span class="font-display text-4xl tabular-nums">{stat.value}</span>
				<span class="text-sm text-muted">{stat.label}</span>
			</a>
		</li>
	{/each}
</ul>

<section class="mt-12">
	<div class="flex items-baseline justify-between gap-4">
		<h2 class="text-2xl">Latest enquiries</h2>
		<a href={resolve('/(admin)/admin/enquiries')} class="text-sm underline underline-offset-4">
			See all
		</a>
	</div>
	{#if data.latest.length === 0}
		<p class="mt-4 text-muted">
			No enquiries yet. They’ll appear here as soon as someone gets in touch.
		</p>
	{:else}
		<ul class="mt-4 divide-y divide-line border-y border-line">
			{#each data.latest as enquiry (enquiry.id)}
				<li>
					<a
						href={resolve('/(admin)/admin/enquiries/[id]', { id: enquiry.id })}
						class="flex flex-wrap justify-between gap-2 py-3 hover:text-rose"
					>
						<span>{enquiry.name} · {enquiryTypeLabel[enquiry.type]}</span>
						<span class="text-sm text-muted tabular-nums">
							{formatDate(enquiry.createdAt)} · {enquiry.status}
						</span>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</section>
