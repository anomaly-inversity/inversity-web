import { api } from "#lib/network/api.ts";
import type { Success } from "#lib/type/api.js";
import type { User } from "#lib/type/entity.js";

export const profileService = {
  async getProfile() {
    const res = await api.client.get<Success<{ profile: User }>>("/profile");
    return res.data;
  },
};
