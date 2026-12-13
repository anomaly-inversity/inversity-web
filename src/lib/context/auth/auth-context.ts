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
} | null;

export type AuthContext = {
  session: AuthContextSession;
  setSession: (session: AuthContextSession | null) => any;
};

export const [getAuth, setAuth] = createContext<AuthContext>();
