import { api } from "#lib/network/api.ts";
import type { Success } from "#lib/type/api.js";
import type { PresignedURLResponse, RequestPresignedURL } from "./schema";

export const storageService = {
  async requestPresignedUrl(data: RequestPresignedURL) {
    const res = await api.client.post<Success<PresignedURLResponse>>(
      "/storage/presigned-url",
      data,
    );
    return res.data;
  },
};
