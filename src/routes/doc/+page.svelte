<script lang="ts">
  import ConfirmDialog from "#lib/components/app/confirm-dialog.svelte";
  import DocumentRenameDialog from "#lib/components/main/document/document-rename-dialog.svelte";
  import DocumentsActions from "#lib/components/main/document/documents-actions.svelte";
  import DocumentsGridLayout from "#lib/components/main/document/documents-grid-layout.svelte";
  import DocumentsListLayout from "#lib/components/main/document/documents-list-layout.svelte";
  import type { DocumentDetailLayoutProps } from "#lib/components/main/document/type/document-layout.js";
  import { Button } from "#lib/components/ui/button";
  import { ButtonGroup } from "#lib/components/ui/button-group/index.ts";
  import * as Empty from "#lib/components/ui/empty";
  import Input from "#lib/components/ui/input/input.svelte";
  import {
    useCreateDocument,
    useDeleteDocument,
    useGetDocuments,
    useUpdateDocument,
  } from "#lib/module/document/hook.ts";
  import { useRequestPresignedUrlStorage } from "#lib/module/storage/hook.ts";
  import type { Document } from "#lib/type/entity.js";
  import { storageUrl } from "#lib/utils/storage.ts";
  import { goto } from "$app/navigation";
  import {
    CheckIcon,
    FolderCodeIcon,
    LayoutGridIcon,
    LayoutListIcon,
    SearchIcon,
    type LucideIcon,
  } from "@lucide/svelte";
  import { useQueryClient } from "@tanstack/svelte-query";
  import type { Component } from "svelte";

  type Layout = "list" | "grid";
  const layouts: [Layout, LucideIcon][] = [
    ["grid", LayoutGridIcon],
    ["list", LayoutListIcon],
  ];
  const queryClient = useQueryClient();

  let layout = $state<Layout>("grid");

  let orderBy = $state<string>("name-asc");
  let dateRange = $state<string>();
  let renamedDocument = $state<Document | null>(null);
  let deletedDocument = $state<Document | null>(null);
  let documents = $state<Document[]>([]);
  let search = $state<string>("");

  let filteredDocuments = $derived(() => {
    if (!search) return documents;
    return documents.filter((d) =>
      d.title.toLowerCase().includes(search.toLowerCase()),
    );
  });

  const { query } = $derived(
    useGetDocuments({ orderBy: orderBy as any, dateRange }),
  );
  const { mutation: requestPresignedURLMutation } =
    useRequestPresignedUrlStorage();
  const { mutation: updateMutation } = useUpdateDocument();
  const { mutation: createMutation } = useCreateDocument();
  const { mutation: deleteMutation } = useDeleteDocument();

  function onAdd() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".pdf";
    input.click();
    input.onchange = () => {
      const file = input.files?.[0];
      if (file) {
        handleAdd(file);
      }
    };
  }

  async function handleAdd(file: File) {
    const filepath = `file/${file.name}`;
    const { data } = await requestPresignedURLMutation.mutateAsync({
      action: "put",
      key: filepath,
      contentType: file.type,
    });

    const url = data?.url;
    if (!url) return;

    await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": file.type,
      },
      body: file,
    });

    try {
      const res = await createMutation.mutateAsync({
        title: file.name,
        filePath: filepath,
      });

      if (!res.data) return;

      queryClient.invalidateQueries({ queryKey: ["get-documents"] });
      goto(`/doc/${res.data.document.id}`);
    } catch (err) {
      //
    }
  }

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

  async function handleDelete() {
    if (deletedDocument) {
      await deleteMutation.mutateAsync({ id: deletedDocument.id });
      documents = documents.filter((d) => d.id != deletedDocument?.id);
      deletedDocument = null;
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

  <div class="mt-3 relative">
    <div
      class="absolute top-0 bottom-0 left-0 w-10 flex items-center justify-center text-muted-foreground"
    >
      <SearchIcon class="size-4" />
    </div>
    <Input bind:value={search} placeholder="Search Document" class="pl-10" />
  </div>

  <div class="mt-5 flex-1">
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
      documents={filteredDocuments()}
      onSeeDetail={handleSeeDetail}
      onRename={(document) => (renamedDocument = document)}
      onDelete={(document) => (deletedDocument = document)}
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

    <ConfirmDialog
      title="Delete Document"
      description="Are you sure want to delete this document?"
      open={!!deletedDocument}
      onOpenChange={(v) => {
        if (!v) deletedDocument = null;
      }}
      confirmText={deleteMutation.isPending ? "Deleting..." : "Delete"}
      confirmVariant="destructive"
      onConfirm={handleDelete}
      loading={deleteMutation.isPending}
    />
  </div>
</div>
