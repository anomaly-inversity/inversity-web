import { profileService } from "#lib/module/profile/service.ts";
import { createQuery } from "@tanstack/svelte-query";

export function useGetProfile({ enabled }: { enabled?: boolean } = {}) {
  const query = createQuery(() => ({
    queryKey: ["get-profile"],
    queryFn: async () => {
      return await profileService.getProfile();
    },
    enabled,
  }));

  return { query };
}
