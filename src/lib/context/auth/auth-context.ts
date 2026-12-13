import type { User } from "#lib/type/entity.js";
import type { StripEmptyObjects } from "better-auth";
import { createContext } from "svelte";

export type AuthContextSession = {
  user: StripEmptyObjects<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    email: string;
    emailVerified: boolean;
    name: string;
    image?: string | null | undefined;
  }>;
  session: StripEmptyObjects<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    userId: string;
    expiresAt: Date;
    token: string;
    ipAddress?: string | null | undefined;
    userAgent?: string | null | undefined;
  }>;
};

export type AuthContext = {
  session: AuthContextSession | null;
  user: User | null;
  setSession: (session: AuthContextSession | null) => any;
  setUser: (user: User | null) => any;
};

export const [getAuth, setAuth] = createContext<AuthContext>();
