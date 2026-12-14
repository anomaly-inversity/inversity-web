<script lang="ts">
  import type { Snippet } from "svelte";
  import { setAuth, type AuthContext } from "./auth-context";
  import { useGetProfile } from "#lib/module/profile/hook.ts";
  import { useGetSession } from "#lib/module/auth/hook.ts";

  interface Props {
    children: Snippet;
  }

  let canGetProfile = $state(false);
  let authCtx = $state<AuthContext>({
    user: null,
    setUser: (v) => {
      authCtx.user = v;
    },
    session: null,
    setSession: (v) => {
      authCtx.session = v;
    },
  });

  const { getSession } = useGetSession();
  const { query } = $derived(useGetProfile({ enabled: canGetProfile }));

  async function initialize() {
    const session = await getSession();

    if (session?.error) {
      return;
    }

    authCtx.session = session?.data;
    canGetProfile = !!session?.data;
  }

  setAuth(authCtx);

  $effect.pre(() => {
    initialize();
  });

  $effect(() => {
    if (query.data && query.data.data) {
      canGetProfile = false;
      authCtx.setUser(query.data.data.profile);
    }
  });

  const { children }: Props = $props();
</script>

{@render children()}
