<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatDate } from '#lib/admin-format.ts';

	let { data } = $props();
	const exportHref = $derived(
		resolve('/(admin)/admin/subscribers/export.csv') +
			(data.tag ? `?tag=${encodeURIComponent(data.tag)}` : '')
	);
</script>

<svelte:head><title>Subscribers | Studio admin</title></svelte:head>

<!-- eslint-disable svelte/no-navigation-without-resolve -- export link is a resolved path plus optional query string -->
<div class="flex flex-wrap items-end justify-between gap-4">
	<h1 class="text-4xl">Subscribers</h1>
	<a
		href={exportHref}
		download
		class="min-h-10 border border-ink px-4 py-2 text-sm transition-colors hover:bg-ink hover:text-ground"
	>
		Export CSV
	</a>
</div>
<!-- eslint-enable svelte/no-navigation-without-resolve -->
<p class="mt-3 max-w-prose text-sm text-muted">
	A backup of everyone who signed up on the website. Mailchimp is still the home of the mailing
	list.
</p>

<!-- eslint-disable svelte/no-navigation-without-resolve -- filter links add a query string to a resolved path -->
<nav aria-label="Filter by tag" class="mt-6 flex flex-wrap gap-2 text-sm">
	<a
		href={resolve('/(admin)/admin/subscribers')}
		aria-current={data.tag === null ? 'page' : undefined}
		class="min-h-10 border border-line px-4 py-2 hover:border-ink aria-[current=page]:border-ink aria-[current=page]:bg-ink aria-[current=page]:text-ground"
	>
		All
	</a>
	{#each data.tags as tag (tag)}
		<a
			href={`${resolve('/(admin)/admin/subscribers')}?tag=${encodeURIComponent(tag)}`}
			aria-current={data.tag === tag ? 'page' : undefined}
			class="min-h-10 border border-line px-4 py-2 hover:border-ink aria-[current=page]:border-ink aria-[current=page]:bg-ink aria-[current=page]:text-ground"
		>
			{tag}
		</a>
	{/each}
</nav>
<!-- eslint-enable svelte/no-navigation-without-resolve -->

{#if data.subscribers.length === 0}
	<p class="mt-8 text-muted">No subscribers yet.</p>
{:else}
	<div class="mt-8 overflow-x-auto border border-line">
		<table class="w-full min-w-[36rem] text-left text-sm">
			<thead class="bg-panel text-xs tracking-[0.12em] text-muted uppercase">
				<tr>
					<th class="p-3">Signed up</th><th class="p-3">Email</th><th class="p-3">Name</th><th
						class="p-3"
					>
						Tags
					</th><th class="p-3">Mailchimp</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-line">
				{#each data.subscribers as s (s.id)}
					<tr>
						<td class="p-3 whitespace-nowrap tabular-nums">{formatDate(s.createdAt)}</td>
						<td class="p-3 break-all">{s.email}</td>
						<td class="p-3">{s.firstName ?? '–'}</td>
						<td class="p-3">{s.tags.join(', ')}</td>
						<td class="p-3">{s.mailchimpStatus}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/if}
