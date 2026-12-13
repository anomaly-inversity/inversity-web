import { auth } from "#lib/utils/auth.ts";

export function useAuthenticate() {
  const signIn = async function () {
    const { origin } = window.location;

    const data = await auth.signIn.social({
      provider: "google",
      newUserCallbackURL: `${origin}/register`,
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
