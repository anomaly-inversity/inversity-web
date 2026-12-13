<script lang="ts">
  import DocumentsActions from "#lib/components/main/document/documents-actions.svelte";
  import DocumentsGridLayout from "#lib/components/main/document/documents-grid-layout.svelte";
  import DocumentsListLayout from "#lib/components/main/document/documents-list-layout.svelte";
  import { Button } from "#lib/components/ui/button";
  import { ButtonGroup } from "#lib/components/ui/button-group/index.ts";
  import * as Empty from "#lib/components/ui/empty";
  import { useGetDocuments } from "#lib/module/document/hook.ts";
  import {
    CheckIcon,
    FolderCodeIcon,
    LayoutGridIcon,
    LayoutListIcon,
    type LucideIcon,
  } from "@lucide/svelte";

  type Layout = "list" | "grid";
  const layouts: [Layout, LucideIcon][] = [
    ["grid", LayoutGridIcon],
    ["list", LayoutListIcon],
  ];

  let layout = $state<Layout>("grid");

  function onAdd() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".pdf";
    input.click();
  }

  let orderBy = $state<string>("name-asc");
  let dateRange = $state<string>();

  const { query } = $derived(
    useGetDocuments({ orderBy: orderBy as any, dateRange }),
  );

  $effect.pre(() => {
    const savedLayout = localStorage.getItem("layout");
    if (["grid", "list"].includes(savedLayout || "")) {
      layout = savedLayout as Layout;
    }
  });

  $effect(() => {
    localStorage.setItem("layout", layout);
  });

  const documents = $derived(query.data?.data?.documents || []);
</script>

<div class="mx-auto flex w-6xl max-w-full flex-1 flex-col p-4 px-4! md:p-10">
  <div class="flex items-center justify-between">
    <div class="text-2xl font-semibold">My Documents</div>
    <ButtonGroup>
      {#each layouts as [v, Icon] (v)}
        <Button
          variant="outline"
          class={layout == v ? "text-primary!" : ""}
          onclick={() => (layout = v)}
        >
          {#if layout == v}
            <CheckIcon />
          {/if}
          <Icon />
        </Button>
      {/each}
    </ButtonGroup>
  </div>

  <div class="mt-3">
    <DocumentsActions {onAdd} bind:orderBy bind:dateRange />
  </div>

  <div class="mt-10 flex-1">
    {#if documents.length == 0}
      <Empty.Root>
        <Empty.Header>
          <Empty.Media variant="icon">
            <FolderCodeIcon />
          </Empty.Media>
          <Empty.Title class="text-2xl font-bold">Documents empty</Empty.Title>
          <Empty.Description class="text-base">
            Please upload your document first!
          </Empty.Description>
        </Empty.Header>
      </Empty.Root>
    {/if}

    {#if layout == "list"}
      <DocumentsListLayout {documents} />
    {:else if layout == "grid"}
      <DocumentsGridLayout {documents} />
    {/if}
  </div>
</div>
