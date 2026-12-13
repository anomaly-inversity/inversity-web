<script lang="ts">
  import FieldControl from "#lib/components/form/field-control.svelte";
  import Button from "#lib/components/ui/button/button.svelte";
  import Checkbox from "#lib/components/ui/checkbox/checkbox.svelte";
  import Input from "#lib/components/ui/input/input.svelte";
  import Label from "#lib/components/ui/label/label.svelte";
  import { zodValidation } from "#lib/utils/validation.ts";
  import { createForm } from "@tanstack/svelte-form";
  import z from "zod";

  const form = createForm(() => ({
    defaultValues: {
      firstName: "",
      lastName: "",
      termConditionAgreement: false,
    },
    onSubmit: async ({ value }) => {
      await new Promise((res) => setTimeout(res, 2000));
      console.log(value);
    },
  }));

  function handleSubmit(e: Event) {
    e.preventDefault();
    form.handleSubmit();
  }
</script>

<div class="flex flex-col gap-5">
  <div class="flex flex-col items-center gap-1 text-center">
    <h1 class="text-2xl font-bold">Create Your Account</h1>
    <p class="text-sm text-balance text-muted-foreground">
      Enter your name below to create new account.
    </p>
  </div>
  <form onsubmit={handleSubmit} action="" class="flex flex-col gap-3">
    <form.Field
      name="firstName"
      validators={{
        onChange: ({ value }) =>
          zodValidation(
            value,
            z.string().min(1, { message: "First name required" }),
          ),
      }}
    >
      {#snippet children(field)}
        <FieldControl label="Last Name" labelFor="first-name" {field}>
          <Input
            id="first-name"
            placeholder="Muhammad Izza"
            value={field.state.value}
            onblur={field.handleBlur}
            oninput={(e) => field.handleChange(e.currentTarget.value)}
          />
        </FieldControl>
      {/snippet}
    </form.Field>
    <form.Field
      name="lastName"
      validators={{
        onChange: ({ value }) =>
          zodValidation(
            value,
            z.string().min(1, { message: "Last name required" }),
          ),
      }}
    >
      {#snippet children(field)}
        <FieldControl label="Last Name" labelFor="last-name" {field}>
          <Input
            id="last-name"
            placeholder="Alfiansyah"
            value={field.state.value}
            onblur={field.handleBlur}
            oninput={(e) => field.handleChange(e.currentTarget.value)}
          />
        </FieldControl>
      {/snippet}
    </form.Field>
    <form.Field
      name="termConditionAgreement"
      validators={{
        onChange: ({ value }) =>
          zodValidation(
            value,
            z.literal(true, { message: "Term and condition must be agreed" }),
          ),
      }}
    >
      {#snippet children(field)}
        <div class="mb-4">
          <FieldControl {field}>
            <div class="flex items-center gap-2">
              <Checkbox
                checked={field.state.value}
                onCheckedChange={(v) => field.handleChange(v)}
                onblur={field.handleBlur}
                id="term-conditions"
              />
              <Label
                for="term-conditions"
                class="text-xs text-muted-foreground"
              >
                I agree to term and conditions!
              </Label>
            </div>
          </FieldControl>
        </div>
      {/snippet}
    </form.Field>
    <form.Subscribe>
      {#snippet children(field)}
        <Button type="submit" class="w-full" disabled={field.isSubmitting}>
          {field.isSubmitting ? "Creating Account..." : "Create Account"}
        </Button>
      {/snippet}
    </form.Subscribe>
  </form>
</div>
