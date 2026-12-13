<script lang="ts">
  import { page } from "$app/state";
  import DocumentActions from "#lib/components/main/document/document-actions.svelte";
  import DocumentViewer from "#lib/components/main/document/document-viewer.svelte";
  import Badge from "#lib/components/ui/badge/badge.svelte";
  import * as Card from "#lib/components/ui/card/index.ts";
  import Progress from "#lib/components/ui/progress/progress.svelte";
  import Separator from "#lib/components/ui/separator/separator.svelte";
  import { useGetDocumentDetail } from "#lib/module/document/hook.ts";
  import { formatDate } from "#lib/utils/format.ts";
  import { BotIcon, ChevronRightIcon, DotIcon } from "@lucide/svelte";
  import { ArcChart } from "layerchart";
  import { documentStatusIndicatorBg } from "#lib/constant/document.ts";
  import { storageUrl } from "#lib/utils/storage.ts";
  import type { DocumentReview } from "#lib/type/entity.js";

  const id = page.params.id;
  const { query } = useGetDocumentDetail({ documentId: id });

  const document = $derived(query.data?.data?.document);
  const aiScore = $derived(document?.aiScore || 0);
  const documentReviewsPerPages = $derived(() => {
    let data: Array<{
      page: number;
      reviews: DocumentReview[];
    }> = [];

    for (const r of document?.reviews || []) {
      const pageData = data.find((d) => d.page == r.page);
      if (pageData) {
        data.map((d) => {
          if (d.page == r.page) {
            d.reviews = [...d.reviews, r];
          }
        });
      } else {
        data = [
          ...data,
          {
            page: r.page,
            reviews: [r],
          },
        ];
      }
    }

    return data.sort((a, b) => (a.page < b.page ? -1 : 1));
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
            <Card.Root>
              <Card.Content>
                <div class="flex items-center gap-4">
                  <div class="relative" style="width: 80px">
                    <ArcChart
                      data={[
                        {
                          key: "Probability",
                          value: aiScore,
                          color:
                            aiScore <= 30
                              ? "oklch(72.3% 0.219 149.579)"
                              : aiScore <= 60
                                ? "oklch(70.5% 0.213 47.604)"
                                : "oklch(63.7% 0.237 25.331)",
                        },
                      ]}
                      key="key"
                      value="value"
                      maxValue={100}
                      innerRadius={-8}
                      cornerRadius={5}
                      height={80}
                      width={80}
                    />
                    <div
                      class="absolute top-0 right-0 bottom-0 left-0 flex flex-col items-center justify-center"
                    >
                      <div class="text-lg font-bold">
                        {Math.round(aiScore)}%
                      </div>
                      <div class="-mt-1 text-xs text-muted-foreground">AI</div>
                    </div>
                  </div>
                  <div class="flex-1 space-y-2">
                    <div
                      class="inline-flex items-center gap-1 rounded-full {aiScore <=
                      30
                        ? 'bg-green-500/10 text-green-500'
                        : aiScore <= 60
                          ? 'bg-orange-500/10 text-orange-500'
                          : 'bg-red-500/10 text-red-500'} px-1.5 py-0.5 text-xs"
                    >
                      <BotIcon class="size-3" />
                      <span class="font-semibold">
                        {aiScore <= 30
                          ? "Likely Human"
                          : aiScore <= 60
                            ? "Mix AI/Human"
                            : "Likely AI"}
                      </span>
                    </div>
                    <p class="text-sm text-muted-foreground">
                      AI probability {aiScore}% - Each predict of paragraphs.
                    </p>
                  </div>
                </div>
              </Card.Content>
            </Card.Root>
            <div
              class="mt-5 text-xs font-medium text-muted-foreground uppercase"
            >
              PER PAGE - CLICK TO SEE DETAIL
            </div>
            <div class="mt-3 space-y-2 max-h-80 -m-3 p-3 overflow-y-auto">
              {#each documentReviewsPerPages() as d (d.page)}
                {@const totalAI = d.reviews.filter(
                  (r) => r.aiScore > 50,
                ).length}
                {@const percentageAI =
                  d.reviews.map((r) => r.aiScore).reduce((p, c) => p + c) /
                  d.reviews.length}
                <Card.Root class="gap-1 p-2">
                  <div class="flex items-center gap-3">
                    <div
                      class="flex size-7 items-center justify-center rounded-lg bg-muted font-semibold"
                    >
                      {d.page}
                    </div>
                    <div class="flex-1">
                      <div class="font-semibold">Halaman {d.page}</div>
                      <div class="text-xs text-muted-foreground">
                        {totalAI > 0
                          ? `${totalAI}/${d.reviews.length} kalimat terdeteksi AI`
                          : "Tidak terdeteksi AI"}
                      </div>
                    </div>
                    <Badge variant="secondary"
                      >{Math.round(percentageAI)}% AI</Badge
                    >
                    <ChevronRightIcon class="size-4 text-muted-foreground" />
                  </div>
                  <Progress
                    value={percentageAI}
                    max={100}
                    class="w-full {percentageAI <= 30
                      ? '**:data-[slot=progress-indicator]:bg-green-500'
                      : percentageAI <= 60
                        ? '**:data-[slot=progress-indicator]:bg-orange-500'
                        : '**:data-[slot=progress-indicator]:bg-red-500'}"
                  />
                </Card.Root>
              {/each}
            </div>
          </Card.Content>
        </Card.Root>
      </div>
    </div>
  {/if}
</div>
