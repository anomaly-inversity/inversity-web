import { auth } from "#lib/utils/auth.ts";

export function useAuthenticate() {
  const signIn = async function () {
    const data = await auth.signIn.social({
      provider: "google",
      callbackURL: `${window.location.origin}/doc`,
    });

    return data;
  };

  const signOut = async function () {
    const data = await auth.signOut({
      callbackURL: `${window.location.origin}/`,
    });

    return data;
  };

  return { signIn, signOut };
}

export function useGetSession() {
  const getSession = async function () {
    const session = await auth.getSession();
    return session;
  };

  return { getSession };
}
