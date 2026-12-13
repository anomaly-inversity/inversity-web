<script lang="ts">
  import type { Snippet } from "svelte";
  import Field from "../ui/field/field.svelte";
  import Label from "../ui/label/label.svelte";
  import FieldError from "../ui/field/field-error.svelte";
  import type { AnyFieldApi } from "@tanstack/svelte-form";

  interface Props {
    label?: string;
    labelFor?: string;
    children: Snippet;
    field?: AnyFieldApi;
  }

  let { label, field, children, labelFor }: Props = $props();
</script>

<Field>
  {#if label}
    <Label for={labelFor}>{label}</Label>
  {/if}

  {@render children()}

  {#if field?.state.meta.errors && field.state.meta.errors.length > 0}
    <FieldError class="text-xs">
      {field.state.meta.errors
        .map((e) => (typeof e == "string" ? e : e?.message || "Unknown error"))
        .join(", ")}
    </FieldError>
  {/if}
</Field>
