<script lang="ts">
  import Button from "#lib/components/ui/button/button.svelte";
  import { ChevronDownIcon, PlusIcon, XIcon } from "@lucide/svelte";
  import * as DropdownMenu from "../../ui/dropdown-menu";
  import moment from "moment";
  import ButtonGroup from "#lib/components/ui/button-group/button-group.svelte";

  const orderByOptions: [string, string][] = [
    ["name-asc", "Name (ASC)"],
    ["name-desc", "Name (DESC)"],
    ["uploadedAt-desc", "Newest"],
    ["uploadedAt-asc", "Oldest"],
  ];

  const dateRangeOptions: [string, string][] = [
    [
      [
        moment().format("YYYY-MM-DD"),
        moment().add(1, "days").format("YYYY-MM-DD"),
      ].join(":"),
      "Today",
    ],
    [
      [
        moment().subtract(7, "days").format("YYYY-MM-DD"),
        moment().format("YYYY-MM-DD"),
      ].join(":"),
      "Last 7 Days",
    ],
    [
      [
        moment().subtract(30, "days").format("YYYY-MM-DD"),
        moment().format("YYYY-MM-DD"),
      ].join(":"),
      "Last 30 Days",
    ],
    [
      [
        moment(new Date(new Date().getFullYear(), 0, 1)).format("YYYY-MM-DD"),
        moment().format("YYYY-MM-DD"),
      ].join(":"),
      "This Year",
    ],
  ];

  interface Props {
    onAdd?: () => void;
    orderBy?: string;
    dateRange?: string;
  }

  let {
    onAdd,
    orderBy = $bindable(),
    dateRange = $bindable(),
  }: Props = $props();
  let selectedOrderByLabel = $derived(
    orderByOptions.find(([v]) => v == orderBy)?.[1],
  );
  let selectedDateRangeLabel = $derived(
    dateRangeOptions.find(([v]) => v.toString() == dateRange?.toString())?.[1],
  );

  let openDateRange = $state(false);
</script>

<div class="flex items-center justify-start gap-2">
  <Button onclick={onAdd}>
    <PlusIcon />
    Add New
  </Button>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      <Button
        variant="outline"
        class={selectedOrderByLabel ? "text-primary!" : ""}
      >
        {selectedOrderByLabel || "Order By"}
        <ChevronDownIcon class="size-2" />
      </Button>
    </DropdownMenu.Trigger>
    <DropdownMenu.Content class="w-auto">
      {#each orderByOptions as [v, label] (v)}
        <DropdownMenu.Item
          class="whitespace-nowrap"
          onclick={() => (orderBy = v)}
        >
          {label}
        </DropdownMenu.Item>
      {/each}
    </DropdownMenu.Content>
  </DropdownMenu.Root>

  <div class="flex flex-col">
    <ButtonGroup>
      <Button
        variant="outline"
        class={selectedDateRangeLabel ? "text-primary!" : ""}
        onclick={() => (openDateRange = true)}
      >
        {selectedDateRangeLabel || "Uploaded At"}
        <ChevronDownIcon class="size-2" />
      </Button>
      {#if selectedDateRangeLabel}
        <Button variant="outline" onclick={() => (dateRange = undefined)}>
          <XIcon />
        </Button>
      {/if}
    </ButtonGroup>
    <DropdownMenu.Root
      open={openDateRange}
      onOpenChange={(v: boolean) => (openDateRange = v)}
    >
      <DropdownMenu.Trigger></DropdownMenu.Trigger>
      <DropdownMenu.Content class="w-auto">
        {#each dateRangeOptions as [v, label] (v.toString())}
          <DropdownMenu.Item
            class="whitespace-nowrap"
            onclick={() => (dateRange = v)}
          >
            {label}
          </DropdownMenu.Item>
        {/each}
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </div>
</div>
