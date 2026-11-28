<script lang="ts">
	import { resolve } from '$app/paths';
	import { enquiryStatuses, enquiryTypeLabel, formatDate } from '#lib/admin-format.ts';

	let { data } = $props();
	const filters = [null, ...enquiryStatuses] as const;
</script>

<svelte:head><title>Enquiries | Studio admin</title></svelte:head>

<h1 class="text-4xl">Enquiries</h1>

<!-- eslint-disable svelte/no-navigation-without-resolve -- filter links add a query string to a resolved path -->
<nav aria-label="Filter by status" class="mt-6 flex flex-wrap gap-2 text-sm">
	{#each filters as filter (filter ?? 'all')}
		<a
			href={filter
				? `${resolve('/(admin)/admin/enquiries')}?status=${filter}`
				: resolve('/(admin)/admin/enquiries')}
			aria-current={data.status === filter ? 'page' : undefined}
			class="min-h-10 border border-line px-4 py-2 capitalize transition-colors hover:border-ink aria-[current=page]:border-ink aria-[current=page]:bg-ink aria-[current=page]:text-ground"
		>
			{filter ?? 'All'}
		</a>
	{/each}
</nav>
<!-- eslint-enable svelte/no-navigation-without-resolve -->

{#if data.enquiries.length === 0}
	<p class="mt-8 text-muted">No enquiries{data.status ? ` marked “${data.status}”` : ''} yet.</p>
{:else}
	<div class="mt-8 overflow-x-auto border border-line">
		<table class="w-full min-w-[40rem] text-left text-sm">
			<thead class="bg-panel text-xs tracking-[0.12em] text-muted uppercase">
				<tr>
					<th class="p-3">Received</th><th class="p-3">Name</th><th class="p-3">Service</th><th
						class="p-3"
					>
						Budget
					</th><th class="p-3">Status</th><th class="p-3">Files</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-line">
				{#each data.enquiries as enquiry (enquiry.id)}
					<tr class="hover:bg-panel">
						<td class="p-3 whitespace-nowrap tabular-nums">{formatDate(enquiry.createdAt)}</td>
						<td class="p-3">
							<a
								class="underline underline-offset-4 hover:text-rose"
								href={resolve('/(admin)/admin/enquiries/[id]', { id: enquiry.id })}
							>
								{enquiry.name}
							</a>
							<span class="block text-muted">{enquiry.email}</span>
						</td>
						<td class="p-3">{enquiryTypeLabel[enquiry.type]}</td>
						<td class="p-3">{enquiry.budget ?? '–'}</td>
						<td class="p-3 capitalize">{enquiry.status}</td>
						<td class="p-3 tabular-nums">{enquiry._count.attachments}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/if}
