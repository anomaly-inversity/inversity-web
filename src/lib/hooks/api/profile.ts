import { api } from "#lib/network/api.ts";
import { createQuery } from "@tanstack/svelte-query";

export function useGetProfile({ enabled }: { enabled?: boolean } = {}) {
  const query = createQuery(() => ({
    queryKey: ["get-profile"],
    queryFn: async () => {
      const res = await api.client.get("/profile");
      return res.data;
    },
    enabled,
  }));

  return { query };
}
