<script lang="ts">
  import FieldControl from "#lib/components/form/field-control.svelte";
  import Button from "#lib/components/ui/button/button.svelte";
  import * as Dialog from "#lib/components/ui/dialog";
  import Input from "#lib/components/ui/input/input.svelte";
  import type { Document } from "#lib/type/entity.js";
  import { zodValidation } from "#lib/utils/validation.ts";
  import { createForm } from "@tanstack/svelte-form";
  import z from "zod";

  interface Props {
    document?: Document | null;
    onRename?: (val: { title: string }) => void;
    open?: boolean;
    onOpenChange?: (v: boolean) => void;
    isRenaming?: boolean;
  }

  let { document, open, onOpenChange, onRename, isRenaming }: Props = $props();
  let inputEl = $state<HTMLInputElement | null>(null);

  const form = createForm(() => ({
    defaultValues: {
      title: document?.title || "",
    },
    onSubmit: (v) => {
      onRename?.(v.value);
    },
  }));

  $effect(() => {
    if (inputEl && open) {
      inputEl?.addEventListener("focus", () => {
        inputEl?.select();
      });
    }
  });
</script>

<Dialog.Root {open} {onOpenChange}>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Rename Document</Dialog.Title>
    </Dialog.Header>
    <form
      onsubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      class="flex flex-col gap-4"
    >
      <form.Field
        name="title"
        validators={{
          onChange: ({ value }) =>
            zodValidation(
              value,
              z.string().min(1, { message: "Name is required" }),
            ),
        }}
      >
        {#snippet children(field)}
          <FieldControl label="Name" labelFor="rename-title" {field}>
            <Input
              bind:ref={inputEl}
              id="rename-title"
              placeholder="Enter name"
              value={field.state.value}
              onblur={field.handleBlur}
              oninput={(e) => field.handleChange(e.currentTarget.value)}
            />
          </FieldControl>
        {/snippet}
      </form.Field>
      <div class="flex items-center justify-end gap-2">
        <Button
          type="button"
          variant="ghost"
          onclick={() => onOpenChange?.(false)}>Cancel</Button
        >
        <Button disabled={isRenaming} type="submit"
          >{isRenaming ? "Renaming..." : "Rename"}</Button
        >
      </div>
    </form>
  </Dialog.Content>
</Dialog.Root>
