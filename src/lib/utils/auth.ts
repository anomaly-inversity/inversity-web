import { createAuthClient } from 'better-auth/svelte';
import { BACKEND_URL } from '$app/env/public';

export const auth = createAuthClient({
	baseURL: BACKEND_URL
});
