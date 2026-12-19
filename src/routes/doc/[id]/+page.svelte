<script lang="ts">
  import { BACKEND_URL } from "$app/env/public";
  import { page } from "$app/state";
  import DocumentActions from "#lib/components/main/document/document-actions.svelte";
  import DocumentViewer from "#lib/components/main/document/document-viewer.svelte";
  import * as Card from "#lib/components/ui/card/index.ts";
  import Separator from "#lib/components/ui/separator/separator.svelte";
  import {
    useDeleteDocument,
    useGetDocumentDetail,
    useRebuildDocument,
    useUpdateDocument,
  } from "#lib/module/document/hook.ts";
  import { formatDate } from "#lib/utils/format.ts";
  import {
    BrainIcon,
    CircleCheckIcon,
    DotIcon,
    LoaderCircleIcon,
  } from "@lucide/svelte";
  import { documentStatusIndicatorBg } from "#lib/constant/document.ts";
  import { storageUrl } from "#lib/utils/storage.ts";
  import DocumentAiPrediction from "#lib/components/main/document/detail/document-ai-prediction.svelte";
  import type { Document } from "#lib/type/entity.js";
  import Progress from "#lib/components/ui/progress/progress.svelte";
  import DocumentRenameDialog from "#lib/components/main/document/document-rename-dialog.svelte";
  import * as Empty from "#lib/components/ui/empty/index.ts";
  import ConfirmDialog from "#lib/components/app/confirm-dialog.svelte";
  import { goto } from "$app/navigation";

  const id = page.params.id;
  const { query } = useGetDocumentDetail({ documentId: id });
  const { mutation: rebuildMutation } = useRebuildDocument();
  const { mutation: updateMutation } = useUpdateDocument();
  const { mutation: deleteMutation } = useDeleteDocument();

  let document = $state<Document | null>(null);
  let events = $state<any[]>([]);
  let progress = $state<number>(0);
  let showRenameDialog = $state(false);
  let showRebuildDialog = $state(false);
  let showDeleteDialog = $state(false);
  let isProcessing = $derived(
    ["pending", "inProgress"].includes(document?.status || "pending"),
  );

  async function handleRebuild() {
    if (document) {
      await rebuildMutation.mutateAsync({ id: document.id });
      showRebuildDialog = false;
    }
  }

  async function handleDelete() {
    if (document) {
      await deleteMutation.mutateAsync({ id: document.id });
      showDeleteDialog = false;
      goto("/doc", { replace: true });
    }
  }

  async function handleRename(v: any) {
    if (document) {
      await updateMutation.mutateAsync({ id: document.id, title: v.title });
      document.title = v.title;
      showRenameDialog = false;
    }
  }

  async function handleDownload() {
    if (document) {
      const a = window.document.createElement("a");
      a.href = storageUrl(document.filePath);
      a.target = "_blank";
      a.click();
    }
  }

  $effect(() => {
    if (query.data?.data?.document) document = query.data?.data?.document;
  });

  $effect(() => {
    if (!document) return;

    const ws = new WebSocket(`${BACKEND_URL}/document/${document.id}/job`);
    ws.onopen = () => {
      ws.send(JSON.stringify({ message: "Client connected" }));
    };
    ws.onmessage = (e) => {
      if (!document) return;

      try {
        const data = JSON.parse(e.data);
        document.status = data.status;
        events = data.events;
        progress = data.progress;

        if (data.progress == 100) {
          query.refetch();
          setTimeout(() => {
            events = [];
          }, 3000);
        }
      } catch (_) {
        //
      }
    };

    return () => {
      ws.close();
    };
  });

  $effect(() => {
    if (query.error) {
      window.history.back();
    }
  });
</script>

<div class="mx-auto flex w-6xl max-w-full flex-1 flex-col p-4 px-4! md:p-10">
  {#if document}
    <div class="mb-5">
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 flex-1 min-w-0">
          <img
            src={document.filePath.endsWith(".pdf")
              ? "/image/icon/pdf.png"
              : "/image/icon/doc.png"}
            alt=""
            class="size-5"
          />
          <div class="text-2xl font-semibold truncate flex-1 min-w-0">
            {document.title}
          </div>
        </div>
        <DocumentActions
          inDetail
          onRebuild={() => (showRebuildDialog = true)}
          onRename={() => (showRenameDialog = true)}
          onDelete={() => (showDeleteDialog = true)}
          onDownload={handleDownload}
        />
      </div>
      <div class="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
        <div class="flex items-center gap-1">
          <div
            class="inline-block size-1.5 rounded-full {documentStatusIndicatorBg[
              document.status
            ]}"
          ></div>
          {document.status}
        </div>
        <DotIcon class="size-3" />
        <div>
          {formatDate(document.createdAt)}
        </div>
      </div>
    </div>
    <div class="flex flex-col items-stretch gap-3 lg:flex-row">
      <div class="w-full lg:flex-1">
        <Card.Root class="h-full p-3">
          <Card.Content class="p-0!">
            <DocumentViewer
              pdfUrl={storageUrl(document.filePath)}
              style="height: 560px"
            />
          </Card.Content>
        </Card.Root>
      </div>
      <div class="w-full lg:w-sm flex flex-col gap-3">
        {#if isProcessing}
          <Card.Root>
            <Card.Header>
              <Card.Title>
                <div class="flex items-center justify-between">
                  <div class="text-base font-semibold">Document Process</div>
                  {#if progress < 100}
                    <LoaderCircleIcon
                      class="animate-spin text-primary size-4"
                    />
                  {/if}
                </div>
              </Card.Title>
            </Card.Header>
            <Card.Content>
              <div class="flex items-center justify-between mb-1">
                <div class="text-xs text-muted-foreground">
                  {progress < 100 ? "Processing..." : "Processed"}
                </div>
                <div class="text-xs text-muted-foreground">{progress}%</div>
              </div>
              <Progress max={100} min={0} class="w-full" value={progress} />
              <div class="mt-3 flex-col flex gap-1">
                {#each events as event, i (i)}
                  <div class="flex items-center gap-2">
                    <CircleCheckIcon class="size-3 text-primary" />
                    <span class="text-xs">{event?.message}</span>
                  </div>
                {/each}
                {#if progress < 100}
                  <div class="flex items-center gap-2">
                    <LoaderCircleIcon
                      class="size-3 animate-spin text-muted-foreground"
                    />
                    <span class="text-xs text-muted-foreground">
                      Please wait
                    </span>
                  </div>
                {/if}
              </div>
            </Card.Content>
          </Card.Root>
        {/if}
        <Card.Root class="flex-1">
          <Card.Header>
            <Card.Title>
              <div class="flex items-center justify-between">
                <div class="text-base font-semibold">Assistant</div>
                <div
                  class="flex items-center gap-1 rounded-full bg-muted px-2 py-0 text-sm"
                >
                  <div class="size-1.5 rounded-full bg-green-500"></div>
                  Online
                </div>
              </div>
            </Card.Title>
          </Card.Header>
          <Separator />
          <Card.Content>
            {#if document.status == "success"}
              <DocumentAiPrediction {document} />
            {:else if ["failed", "pending", "inProgress"].includes(document.status)}
              <Empty.Root>
                <Empty.Header>
                  <Empty.Media variant="icon">
                    {#if isProcessing}
                      <LoaderCircleIcon class="animate-spin" />
                    {:else}
                      <BrainIcon />
                    {/if}
                  </Empty.Media>
                  <Empty.Title class="text-base font-bold">
                    {isProcessing ? "Please wait" : "No reviews"}
                  </Empty.Title>
                  <Empty.Description class="text-xs">
                    {isProcessing
                      ? "Server still processing to generate result."
                      : "Review is not found. Please do rebuild to generating result."}
                  </Empty.Description>
                </Empty.Header>
              </Empty.Root>
            {/if}
          </Card.Content>
        </Card.Root>
      </div>
    </div>
    <DocumentRenameDialog
      {document}
      open={showRenameDialog}
      onOpenChange={(v) => (showRenameDialog = v)}
      isRenaming={updateMutation.isPending}
      onRename={handleRename}
    />
    <ConfirmDialog
      title="Rebuild Document"
      description="Are you sure to rebuild this document? It's related data will be resetted!"
      open={showRebuildDialog}
      onOpenChange={(v) => (showRebuildDialog = v)}
      confirmText={rebuildMutation.isPending ? "Rebuilding..." : "Rebuild"}
      onConfirm={handleRebuild}
      loading={rebuildMutation.isPending}
    />
    <ConfirmDialog
      title="Delete Document"
      description="Are you sure want to delete this document?"
      open={showDeleteDialog}
      onOpenChange={(v) => (showDeleteDialog = v)}
      confirmText={deleteMutation.isPending ? "Deleting..." : "Delete"}
      confirmVariant="destructive"
      onConfirm={handleDelete}
      loading={deleteMutation.isPending}
    />
  {/if}
</div>
