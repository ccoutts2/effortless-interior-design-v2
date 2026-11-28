// See https://svelte.dev/docs/kit/types#app.d.ts
import type { AuthSession } from '#lib/server/auth-config.ts';

declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			user: AuthSession['user'] | null;
			session: AuthSession['session'] | null;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
