const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export type TurnstileResult = { success: boolean; errors: string[] };

/**
 * Verify a Cloudflare Turnstile token server-side. Must pass BEFORE any database write,
 * email or third-party call. Fails closed on network errors.
 */
export async function verifyTurnstile(
	token: FormDataEntryValue | null,
	secret: string,
	remoteIp?: string,
	fetchFn: typeof fetch = fetch
): Promise<TurnstileResult> {
	if (typeof token !== 'string' || token.length === 0 || token.length > 2048) {
		return { success: false, errors: ['missing-input-response'] };
	}
	const body = new URLSearchParams({ secret, response: token });
	if (remoteIp) body.set('remoteip', remoteIp);
	try {
		const res = await fetchFn(VERIFY_URL, { method: 'POST', body });
		if (!res.ok) return { success: false, errors: [`http-${res.status}`] };
		const data = (await res.json()) as { success?: boolean; 'error-codes'?: string[] };
		return { success: data.success === true, errors: data['error-codes'] ?? [] };
	} catch {
		return { success: false, errors: ['network-error'] };
	}
}
