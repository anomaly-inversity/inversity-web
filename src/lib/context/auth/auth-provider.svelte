<script lang="ts">
  import { useGetSession } from "#lib/hooks/api/auth.ts";
  import { useGetProfile } from "#lib/hooks/api/profile.ts";
  import type { Snippet } from "svelte";
  import {
    setAuth,
    type AuthContext,
    type AuthContextSession,
  } from "./auth-context";

  interface Props {
    children: Snippet;
  }

  let canGetProfile = $state(false);
  let authCtx: AuthContext = $state({
    session: null,
    setSession(v) {
      this.session = v as any;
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
    console.log(authCtx.session);
    console.log(query.data);
  });

  const { children }: Props = $props();
</script>

{@render children()}
