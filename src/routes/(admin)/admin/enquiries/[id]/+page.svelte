<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { enquiryStatuses, enquiryTypeLabel, formatDate } from '#lib/admin-format.ts';

	let { data, form } = $props();
	const e = $derived(data.enquiry);
	const details = $derived(
		[
			['Service', enquiryTypeLabel[e.type]],
			['Email', e.email],
			['Phone', e.phone],
			['Location', e.location],
			['Budget', e.budget],
			['Start date', e.startDate],
			['Sent from', e.sourcePage],
			['Email notification', e.emailStatus]
		].filter(([, value]) => value) as [string, string][]
	);
</script>

<svelte:head><title>{e.name} | Enquiries | Studio admin</title></svelte:head>

<a href={resolve('/(admin)/admin/enquiries')} class="text-sm underline underline-offset-4">
	← All enquiries
</a>

<div class="mt-6 grid gap-10 lg:grid-cols-[2fr_1fr]">
	<article class="flex flex-col gap-8">
		<header class="flex flex-col gap-2">
			<p class="eyebrow">Received {formatDate(e.createdAt)}</p>
			<h1 class="text-4xl">{e.name}</h1>
		</header>
		<dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
			{#each details as [label, value] (label)}
				<dt class="text-muted">{label}</dt>
				<dd class="min-w-0 break-words">{value}</dd>
			{/each}
		</dl>
		<section>
			<h2 class="text-2xl">Message</h2>
			<p class="mt-3 whitespace-pre-line">{e.message}</p>
		</section>
		<section>
			<h2 class="text-2xl">Files</h2>
			{#if e.attachments.length === 0}
				<p class="mt-3 text-sm text-muted">No files were attached.</p>
			{:else}
				<ul class="mt-3 divide-y divide-line border-y border-line text-sm">
					{#each e.attachments as file (file.id)}
						<li class="flex justify-between gap-4 py-2">
							<span class="min-w-0 break-words">{file.filename}</span>
							<span class="text-muted tabular-nums">{Math.round(file.size / 1024)} KB</span>
						</li>
					{/each}
				</ul>
				<p class="mt-2 text-xs text-muted">Downloads are added with file uploads in Phase 5.</p>
			{/if}
		</section>
	</article>

	<aside>
		<form
			method="POST"
			use:enhance={() =>
				async ({ update }) =>
					update({ reset: false })}
			class="flex flex-col gap-5 border border-line p-5"
		>
			<label class="flex flex-col gap-2">
				<span class="eyebrow">Status</span>
				<select name="status" class="min-h-11 border border-line bg-ground px-3 capitalize">
					{#each enquiryStatuses as status (status)}
						<option value={status} selected={status === e.status}>{status}</option>
					{/each}
				</select>
			</label>
			<label class="flex flex-col gap-2">
				<span class="eyebrow">Private notes</span>
				<textarea name="notes" rows="6" class="border border-line bg-ground p-3"
					>{e.notes ?? ''}</textarea
				>
			</label>
			<button
				type="submit"
				class="min-h-11 bg-ink px-5 text-sm tracking-[0.2em] text-ground uppercase transition-colors hover:bg-rose active:scale-[0.98]"
			>
				Save
			</button>
			<p aria-live="polite" class="min-h-5 text-sm">
				{form?.saved ? 'Saved.' : (form?.error ?? '')}
			</p>
		</form>
	</aside>
</div>
