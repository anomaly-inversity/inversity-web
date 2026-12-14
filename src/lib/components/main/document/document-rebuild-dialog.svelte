<script lang="ts">
  import Button from "#lib/components/ui/button/button.svelte";
  import * as Dialog from "../../ui/dialog";

  interface Props {
    open?: boolean;
    onOpenChange?: (v: boolean) => void;
    onRebuild?: () => void;
    rebuilding?: boolean;
  }

  let { open, onOpenChange, onRebuild, rebuilding }: Props = $props();
</script>

<Dialog.Root {open} {onOpenChange}>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Rebuild Document</Dialog.Title>
    </Dialog.Header>
    <Dialog.Description>
      Are you sure to rebuild this document? It's related data will be reset!
    </Dialog.Description>
    <div class="flex items-center justify-end gap-2">
      <Button
        variant="ghost"
        type="button"
        onclick={() => onOpenChange?.(false)}>Cancel</Button
      >
      <Button type="button" onclick={onRebuild} disabled={rebuilding}
        >{rebuilding ? "Rebuilding..." : "Rebuild"}</Button
      >
    </div>
  </Dialog.Content>
</Dialog.Root>
