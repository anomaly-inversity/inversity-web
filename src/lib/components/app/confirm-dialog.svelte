<script lang="ts">
  import Button, {
    type ButtonVariant,
  } from "#lib/components/ui/button/button.svelte";
  import * as Dialog from "#lib/components/ui/dialog";

  interface Props {
    open?: boolean;
    onOpenChange?: (v: boolean) => void;
    title: string;
    description: string;
    confirmText?: string;
    confirmVariant?: ButtonVariant;
    onConfirm?: () => void;
    loading?: boolean;
  }

  let {
    title,
    description,
    open,
    onOpenChange,
    onConfirm,
    loading,
    confirmText,
    confirmVariant,
  }: Props = $props();
</script>

<Dialog.Root {open} {onOpenChange}>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>{title}</Dialog.Title>
    </Dialog.Header>
    <Dialog.Description>
      {description}
    </Dialog.Description>
    <div class="flex items-center justify-end gap-2">
      <Button
        variant="ghost"
        type="button"
        onclick={() => onOpenChange?.(false)}>Cancel</Button
      >
      <Button
        type="button"
        variant={confirmVariant}
        onclick={onConfirm}
        disabled={loading}>{confirmText || "Confirm"}</Button
      >
    </div>
  </Dialog.Content>
</Dialog.Root>
