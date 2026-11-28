<script lang="ts">
	import { budgets, services, startDates } from '#lib/forms.ts';

	type Props = { type: 'onsite' | 'general'; id?: string };
	let { type, id = 'enquiry' }: Props = $props();
	let sent = $state(false);
</script>

<form
	class="grid gap-7"
	method="POST"
	enctype="multipart/form-data"
	onsubmit={(event) => {
		// Sending (Resend email, database record, spam checks) is added in Phase 5.
		event.preventDefault();
		sent = true;
	}}
>
	<div class="grid gap-7 sm:grid-cols-2">
		{@render field('name', 'Name', 'text', 'name', true)}
		{@render field('email', 'Email', 'email', 'email', true)}
		{@render field('phone', 'Phone (optional)', 'tel', 'tel', false)}
		{@render field('location', 'Project location', 'text', 'address-level2', false)}
	</div>
	<div class="grid gap-7 sm:grid-cols-2">
		{#if type === 'general'}
			{@render select('service', 'Service', services)}
		{/if}
		{@render select('budget', 'Design budget', budgets)}
		{@render select('startDate', 'Start date', startDates)}
	</div>
	<label class="flex flex-col gap-2" for="{id}-message">
		<span class="eyebrow">Tell me about your home and the rooms</span>
		<textarea
			id="{id}-message"
			name="message"
			rows="6"
			required
			class="border border-ink/60 bg-transparent p-3 text-base transition-colors outline-none focus-visible:border-rose"
		></textarea>
	</label>
	<div class="flex flex-wrap items-center gap-6">
		<button type="submit" class="btn btn-solid">Send</button>
		<p class="text-sm text-muted" aria-live="polite">
			{sent ? 'Thank you. Enquiries open shortly.' : ''}
		</p>
	</div>
</form>

{#snippet field(
	name: string,
	label: string,
	inputType: string,
	autocomplete: string,
	required: boolean
)}
	<label class="flex flex-col gap-2" for="{id}-{name}">
		<span class="eyebrow">{label}{required ? ' *' : ''}</span>
		<input
			id="{id}-{name}"
			{name}
			type={inputType}
			autocomplete={autocomplete as never}
			{required}
			class="border-b border-ink/60 bg-transparent py-2 text-base transition-colors outline-none focus-visible:border-rose"
		/>
	</label>
{/snippet}

{#snippet select(name: string, label: string, options: readonly string[])}
	<label class="flex flex-col gap-2" for="{id}-{name}">
		<span class="eyebrow">{label}</span>
		<select
			id="{id}-{name}"
			{name}
			class="min-h-11 border-b border-ink/60 bg-transparent py-2 text-base outline-none focus-visible:border-rose"
		>
			{#each options as option (option)}<option>{option}</option>{/each}
		</select>
	</label>
{/snippet}
