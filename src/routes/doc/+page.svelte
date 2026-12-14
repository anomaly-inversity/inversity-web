<script lang="ts">
  import DocumentRenameDialog from "#lib/components/main/document/document-rename-dialog.svelte";
  import DocumentsActions from "#lib/components/main/document/documents-actions.svelte";
  import DocumentsGridLayout from "#lib/components/main/document/documents-grid-layout.svelte";
  import DocumentsListLayout from "#lib/components/main/document/documents-list-layout.svelte";
  import type { DocumentDetailLayoutProps } from "#lib/components/main/document/type/document-layout.js";
  import { Button } from "#lib/components/ui/button";
  import { ButtonGroup } from "#lib/components/ui/button-group/index.ts";
  import * as Empty from "#lib/components/ui/empty";
  import {
    useGetDocuments,
    useUpdateDocument,
  } from "#lib/module/document/hook.ts";
  import type { Document } from "#lib/type/entity.js";
  import { storageUrl } from "#lib/utils/storage.ts";
  import { goto } from "$app/navigation";
  import {
    CheckIcon,
    FolderCodeIcon,
    LayoutGridIcon,
    LayoutListIcon,
    type LucideIcon,
  } from "@lucide/svelte";
  import type { Component } from "svelte";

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
  let renamedDocument = $state<Document | null>(null);
  let documents = $state<Document[]>([]);

  const { query } = $derived(
    useGetDocuments({ orderBy: orderBy as any, dateRange }),
  );
  const { mutation: updateMutation } = useUpdateDocument();

  function handleSeeDetail(document: Document) {
    goto(`/doc/${document.id}`);
  }

  function handleDownload(document: Document) {
    const a = window.document.createElement("a");
    a.href = storageUrl(document.filePath);
    a.target = "_blank";
    a.click();
  }

  async function handleRename(val: any) {
    if (renamedDocument) {
      await updateMutation.mutateAsync({
        id: renamedDocument.id,
        title: val.title,
      });
      documents = documents.map((d) => {
        if (d.id == renamedDocument?.id) {
          d.title = val.title;
        }
        return d;
      });
      renamedDocument = null;
    }
  }

  $effect(() => {
    documents = query.data?.data?.documents || [];
  });

  $effect.pre(() => {
    const savedLayout = localStorage.getItem("layout");
    if (["grid", "list"].includes(savedLayout || "")) {
      layout = savedLayout as Layout;
    }
  });

  $effect(() => {
    localStorage.setItem("layout", layout);
  });

  const layoutMap: Record<Layout, Component<DocumentDetailLayoutProps>> = {
    grid: DocumentsGridLayout,
    list: DocumentsListLayout,
  };

  let RenderedLayout = $derived(layoutMap[layout]);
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

    <RenderedLayout
      {documents}
      onSeeDetail={handleSeeDetail}
      onRename={(document) => (renamedDocument = document)}
      onDownload={handleDownload}
    />

    <DocumentRenameDialog
      open={!!renamedDocument}
      onOpenChange={(v) => {
        if (!v) renamedDocument = null;
      }}
      onRename={handleRename}
      isRenaming={updateMutation.isPending}
      document={renamedDocument}
    />
  </div>
</div>
