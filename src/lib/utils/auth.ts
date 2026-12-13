import { createAuthClient } from "better-auth/svelte";
import { BACKEND_URL } from "$app/env/public";
import { api } from "#lib/network/api.ts";

export const auth = createAuthClient({
  baseURL: BACKEND_URL,
  fetchOptions: {
    credentials: "include",
    onSuccess: (ctx) => {
      const token = ctx.response.headers.get("set-auth-token");
      if (token) {
        api.setToken(token);
      }
    },
  },
});
