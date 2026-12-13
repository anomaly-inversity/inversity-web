<script lang="ts">
  import {
    DownloadIcon,
    EllipsisVerticalIcon,
    EyeIcon,
    FilePenIcon,
    RefreshCwIcon,
    TrashIcon,
    type LucideIcon,
  } from "@lucide/svelte";
  import { Button } from "../../ui/button";
  import * as DropdownMenu from "../../ui/dropdown-menu";

  interface Props {
    inDetail?: boolean;
    onSeeDetail?: () => void;
    onRebuild?: () => void;
    onDownload?: () => void;
    onRename?: () => void;
    onDelete?: () => void;
  }

  let {
    inDetail,
    onSeeDetail,
    onRebuild,
    onDownload,
    onRename,
    onDelete,
  }: Props = $props();

  const actions: [string, (() => void) | undefined, LucideIcon][] = $derived(
    inDetail
      ? [
          ["Rebuild", onRebuild, RefreshCwIcon],
          ["Download", onDownload, DownloadIcon],
          ["Rename", onRename, FilePenIcon],
        ]
      : [
          ["Show Detail", onSeeDetail, EyeIcon],
          ["Download", onDownload, DownloadIcon],
          ["Rename", onRename, FilePenIcon],
        ],
  );
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    <Button size="icon-sm" variant="ghost">
      <EllipsisVerticalIcon />
    </Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    {#each actions as [title, onClick, Icon], i (i)}
      <DropdownMenu.Item onclick={onClick}>
        <Icon class="size-3 text-muted-foreground" />
        {title}
      </DropdownMenu.Item>
    {/each}
    <DropdownMenu.Separator />
    <DropdownMenu.Item onclick={onDelete}>
      <TrashIcon class="size-3 text-muted-foreground" />
      <span class="text-destructive!"> Delete </span>
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
