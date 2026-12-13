<script lang="ts">
  import { useGetSession } from "#lib/hooks/api/auth.ts";
  import { useGetProfile } from "#lib/hooks/api/profile.ts";
  import type { Snippet } from "svelte";
  import { setAuth, type AuthContext } from "./auth-context";

  interface Props {
    children: Snippet;
  }

  let canGetProfile = $state(false);
  let authCtx: AuthContext = $state({
    user: null,
    setUser: (v) => {
      authCtx.user = v as any;
    },
    session: null,
    setSession: (v) => {
      authCtx.session = v as any;
    },
  });

  const { getSession } = useGetSession();
  const { query } = $derived(useGetProfile({ enabled: canGetProfile }));

  async function initialize() {
    const session = await getSession();

    if (session.error) {
      return;
    }

    authCtx.session = session.data;
    canGetProfile = true;
  }

  setAuth(authCtx);

  $effect.pre(() => {
    initialize();
  });

  $effect(() => {
    if (query.data) {
      canGetProfile = false;
      authCtx.setUser(query.data.data.profile);
    }
  });

  const { children }: Props = $props();
</script>

{@render children()}
