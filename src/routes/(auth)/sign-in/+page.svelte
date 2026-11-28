<script lang="ts">
	import { enhance } from '$app/forms';
	import logo from '#lib/assets/logo.svg';
	import Turnstile from '#lib/components/Turnstile.svelte';

	let { form } = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Sign in | Effortless Interior Design</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<main id="main" class="wrap grid min-h-svh place-items-center py-16">
	<div class="flex w-full max-w-sm flex-col gap-10">
		<div class="flex flex-col items-center gap-6 text-center">
			<img src={logo} alt="Effortless Interior Design" width="240" height="70" class="w-48" />
			<div class="flex flex-col gap-2">
				<p class="eyebrow">Studio admin</p>
				<h1 class="text-3xl">Sign in</h1>
			</div>
		</div>

		<form
			method="POST"
			class="flex flex-col gap-6"
			use:enhance={() => {
				submitting = true;
				return async ({ update }) => {
					await update({ reset: false });
					submitting = false;
				};
			}}
		>
			<label class="flex flex-col gap-2">
				<span class="eyebrow">Email</span>
				<input
					name="email"
					type="email"
					autocomplete="username"
					required
					value={form?.email ?? ''}
					class="border-b border-ink bg-transparent py-2 text-base outline-none focus-visible:border-rose"
				/>
			</label>
			<label class="flex flex-col gap-2">
				<span class="eyebrow">Password</span>
				<input
					name="password"
					type="password"
					autocomplete="current-password"
					required
					class="border-b border-ink bg-transparent py-2 text-base outline-none focus-visible:border-rose"
				/>
			</label>

			<Turnstile action="sign-in" />

			<p role="alert" aria-live="polite" class="min-h-6 text-sm text-rose">{form?.error ?? ''}</p>

			<button
				type="submit"
				disabled={submitting}
				class="min-h-12 bg-ink px-6 text-sm tracking-[0.2em] text-ground uppercase transition-[background-color,transform] duration-300 hover:bg-rose active:scale-[0.98] disabled:opacity-60"
			>
				{submitting ? 'Signing in…' : 'Sign in'}
			</button>
		</form>
	</div>
</main>
