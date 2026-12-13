import { auth } from "#lib/utils/auth.ts";

export function useAuthenticate() {
  const signIn = async function () {
    const { origin } = window.location;

    const data = await auth.signIn.social({
      provider: "google",
      callbackURL: `${origin}/doc`,
    });

    return data;
  };

  return { signIn };
}

export function useGetSession() {
  const getSession = async function () {
    const session = await auth.getSession();
    return session;
  };

  return { getSession };
}
