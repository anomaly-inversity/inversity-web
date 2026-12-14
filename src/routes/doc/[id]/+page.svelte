<script lang="ts">
  import { BACKEND_URL } from "$app/env/public";
  import { page } from "$app/state";
  import DocumentActions from "#lib/components/main/document/document-actions.svelte";
  import DocumentViewer from "#lib/components/main/document/document-viewer.svelte";
  import * as Card from "#lib/components/ui/card/index.ts";
  import Separator from "#lib/components/ui/separator/separator.svelte";
  import { useGetDocumentDetail } from "#lib/module/document/hook.ts";
  import { formatDate } from "#lib/utils/format.ts";
  import { CircleCheckIcon, DotIcon, LoaderCircleIcon } from "@lucide/svelte";
  import { documentStatusIndicatorBg } from "#lib/constant/document.ts";
  import { storageUrl } from "#lib/utils/storage.ts";
  import DocumentAiPrediction from "#lib/components/main/document/detail/document-ai-prediction.svelte";
  import type { Document } from "#lib/type/entity.js";
  import Progress from "#lib/components/ui/progress/progress.svelte";

  const id = page.params.id;
  const { query } = useGetDocumentDetail({ documentId: id });

  let document = $state<Document | null>(null);
  let events = $state<any[]>([]);
  let progress = $state<number>(0);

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
        <div class="flex items-center gap-2">
          <img
            src={document.filePath.endsWith(".pdf")
              ? "/image/icon/pdf.png"
              : "/image/icon/doc.png"}
            alt=""
            class="size-5"
          />
          <div class="text-2xl font-semibold">{document.title}</div>
        </div>
        <DocumentActions inDetail />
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
        {#if events.length > 0}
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
                    <span class="text-xs text-muted-foreground"
                      >Please wait...</span
                    >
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
            <DocumentAiPrediction {document} />
          </Card.Content>
        </Card.Root>
      </div>
    </div>
  {/if}
</div>
