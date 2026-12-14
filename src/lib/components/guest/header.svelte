<script lang="ts">
  import { app } from "#lib/constant/app.ts";
  import { Button } from "../ui/button";
  import Icon from "../app/icon.svelte";
  import ThemeSwitcher from "../app/theme-switcher.svelte";
  import { getAuth } from "#lib/context/auth/auth-context.ts";
  import NavUser from "../auth/nav-user.svelte";
  import * as Avatar from "../ui/avatar";
  import { useAuthenticate } from "#lib/module/auth/hook.ts";
  import ConfirmDialog from "../app/confirm-dialog.svelte";
  import { goto } from "$app/navigation";

  const auth = getAuth();
  const { signIn, signOut } = useAuthenticate();

  let showLogoutDialog = $state(false);

  async function getStarted() {
    await signIn();
  }

  async function handleLogout() {
    const res = await signOut();
    if (res.error) return;
    goto("/", { replace: true });
    showLogoutDialog = false;

    auth.setSession(null);
    auth.setUser(null);
  }
</script>

<div
  class="sticky top-0 right-0 left-0 z-30 w-full border-b bg-background/20 backdrop-blur-lg"
>
  <div
    class="mx-auto flex h-16 w-6xl max-w-full items-center justify-between px-4"
  >
    <a href="/" class="flex items-center gap-2">
      <Icon />
      <div class="text-xl font-semibold">{app.name}</div>
    </a>
    <div class="flex items-center gap-2">
      <ThemeSwitcher />
      {#if auth.user}
        <NavUser user={auth.user} onLogout={() => (showLogoutDialog = true)}>
          {#snippet trigger()}
            <Avatar.Root>
              <Avatar.Fallback class="font-semibold">
                {auth.user?.name.slice(0, 1).toUpperCase()}
              </Avatar.Fallback>
            </Avatar.Root>
          {/snippet}
        </NavUser>
      {:else}
        <Button
          class="cursor-pointer"
          type="button"
          size="lg"
          onclick={getStarted}
        >
          Get Started
        </Button>
      {/if}
    </div>
  </div>
</div>
<ConfirmDialog
  title="Logout"
  description="Are you sure to logout? Your session will be terminated!"
  open={showLogoutDialog}
  onOpenChange={(v) => (showLogoutDialog = v)}
  confirmText="Logout"
  confirmVariant="destructive"
  onConfirm={handleLogout}
></ConfirmDialog>
