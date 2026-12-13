<script lang="ts">
  import { page } from "$app/state";
  import DocumentActions from "#lib/components/main/document/document-actions.svelte";
  import DocumentViewer from "#lib/components/main/document/document-viewer.svelte";
  import * as Card from "#lib/components/ui/card/index.ts";
  import Separator from "#lib/components/ui/separator/separator.svelte";
  import { useGetDocumentDetail } from "#lib/module/document/hook.ts";
  import { formatDate } from "#lib/utils/format.ts";
  import { DotIcon } from "@lucide/svelte";
  import { documentStatusIndicatorBg } from "#lib/constant/document.ts";
  import { storageUrl } from "#lib/utils/storage.ts";
  import DocumentAiPrediction from "#lib/components/main/document/detail/document-ai-prediction.svelte";

  const id = page.params.id;
  const { query } = useGetDocumentDetail({ documentId: id });

  const document = $derived(query.data?.data?.document);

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
      <div class="w-full lg:w-sm">
        <Card.Root class="h-full">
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
