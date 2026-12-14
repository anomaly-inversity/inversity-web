<script lang="ts">
  import { page } from "$app/state";
  import type { Snippet } from "svelte";
  import * as DropdownMenu from "../ui/dropdown-menu";
  import {
    GalleryVerticalEndIcon,
    HouseIcon,
    LogOutIcon,
  } from "@lucide/svelte";
  import { goto } from "$app/navigation";
  import type { User } from "#lib/type/entity.js";
  import * as Avatar from "../ui/avatar";

  interface Props {
    trigger: Snippet;
    onLogout?: () => void;
    user: User;
  }

  let { user, trigger, onLogout }: Props = $props();
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {@render trigger()}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content class="min-w-48" align="end">
    <DropdownMenu.Label class="p-0 font-normal">
      <div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
        <Avatar.Root class="h-8 w-8 rounded-lg">
          <Avatar.Fallback class="rounded-lg"
            >{user.name.slice(0, 1).toUpperCase()}</Avatar.Fallback
          >
        </Avatar.Root>
        <div class="grid flex-1 text-left text-sm leading-tight">
          <span class="truncate font-medium">{user.name}</span>
          <span class="truncate text-xs">{user.email}</span>
        </div>
      </div>
    </DropdownMenu.Label>
    <DropdownMenu.Separator />
    <DropdownMenu.Item
      onclick={() => goto("/")}
      class={page.route.id == "/" ? "text-primary!" : ""}
    >
      <HouseIcon />
      Home
    </DropdownMenu.Item>
    <DropdownMenu.Item
      onclick={() => goto("/doc")}
      class={page.route.id == "/doc" ? "text-primary!" : ""}
    >
      <GalleryVerticalEndIcon />
      Dashboard
    </DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.Item onclick={onLogout}>
      <LogOutIcon />
      <span class="text-destructive!">Log Out</span>
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
