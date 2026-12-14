import { createMutation } from "@tanstack/svelte-query";
import type { RequestPresignedURL } from "./schema";
import { storageService } from "./service";

export function useRequestPresignedUrlStorage() {
  const mutation = createMutation(() => ({
    mutationKey: ["request-presigned-url-storage"],
    mutationFn: async (data: RequestPresignedURL) => {
      return await storageService.requestPresignedUrl(data);
    },
  }));

  return { mutation };
}
