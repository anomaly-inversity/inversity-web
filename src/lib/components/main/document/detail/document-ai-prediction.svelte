<script lang="ts">
  import Badge from "#lib/components/ui/badge/badge.svelte";
  import * as Card from "#lib/components/ui/card/index.ts";
  import * as Dialog from "#lib/components/ui/dialog/index.ts";
  import Progress from "#lib/components/ui/progress/progress.svelte";
  import { getTheme } from "#lib/context/theme/theme-context.ts";
  import type { Document, DocumentReview } from "#lib/type/entity.js";
  import { BotIcon, ChevronRightIcon } from "@lucide/svelte";
  import ApexCharts from "apexcharts/full";

  interface Props {
    document: Document;
  }

  type ReviewPerPage = {
    page: number;
    reviews: DocumentReview[];
  };

  const theme = getTheme();

  let chartEl: HTMLDivElement;
  let chart: ApexCharts;

  let { document }: Props = $props();
  let selectedReviewPerPage = $state<ReviewPerPage | null>(null);
  const max = {
    human: 45,
    mix: 70,
  };

  const aiScore = $derived(document?.aiScore || 0);
  const documentReviewsPerPages = $derived(() => {
    let data: ReviewPerPage[] = [];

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

  function handleSelect(d: ReviewPerPage) {
    selectedReviewPerPage = d;
  }

  $effect(() => {
    const format = new Intl.NumberFormat("id-ID", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
    const options: ApexCharts.ApexOptions = {
      chart: {
        type: "donut",
      },
      colors: ["#ef4444", "#22c55e"],
      stroke: {
        show: true,
        width: 3,
        colors: [theme.current == "dark" ? "#171717" : "#FFFFFF"],
      },
      series: [
        {
          name: "Score",
          data: [
            {
              x: "AI",
              y: format.format(aiScore),
            },
            {
              x: "Human",
              y: format.format(100 - aiScore),
            },
          ],
        },
      ],
      legend: {
        show: false,
      },
      plotOptions: {
        pie: {
          donut: {
            size: "70%",
          },
        },
      },
    };
    if (!chart) {
      chart = new ApexCharts(chartEl, options);
      chart.render();
    } else {
      chart.updateOptions(options);
    }
  });
</script>

<Card.Root>
  <Card.Content>
    <div class="flex items-center gap-3">
      <div class="relative">
        <div class="relative">
          <div
            class="absolute top-0 right-0 bottom-0 left-0 flex flex-col items-center justify-center"
          >
            <div class="text-lg font-bold">
              {Math.round(aiScore > 50 ? aiScore : 100 - aiScore)}%
            </div>
            <div class="text-muted-foreground text-xs -mt-2">
              {aiScore > 50 ? "AI" : "Human"}
            </div>
          </div>
          <div class="relative" bind:this={chartEl} style="width: 150px"></div>
        </div>
      </div>
      <div class="space-y-5 flex-1">
        <div
          class="inline-flex items-center mt-1 gap-1 rounded-full {aiScore <=
          max.human
            ? 'bg-green-500/10 text-green-500'
            : aiScore <= max.mix
              ? 'bg-orange-500/10 text-orange-500'
              : 'bg-red-500/10 text-red-500'} px-1.5 py-0.5 text-xs"
        >
          <BotIcon class="size-3" />
          <span class="font-semibold">
            {aiScore <= max.human
              ? "Likely Human"
              : aiScore <= max.mix
                ? "Mix AI/Human"
                : "Likely AI"}
          </span>
        </div>
        <div class="flex flex-col">
          <div class="flex items-center gap-2">
            <div class="rounded-full bg-red-500 size-2"></div>
            <span class="text-xs text-muted-foreground">
              AI: {aiScore.toFixed(2)}%
            </span>
          </div>
          <div class="flex items-center gap-2">
            <div class="rounded-full bg-green-500 size-2"></div>
            <span class="text-xs text-muted-foreground">
              Human: {(100 - aiScore).toFixed(2)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  </Card.Content>
</Card.Root>
<div class="mt-5 text-xs font-medium text-muted-foreground uppercase">
  PER PAGE - CLICK TO SEE DETAIL
</div>
<div class="mt-3 space-y-2 max-h-80 -m-3 p-3 overflow-y-auto">
  {#each documentReviewsPerPages() as d (d.page)}
    {@const totalAI = d.reviews.filter((r) => r.aiScore > 50).length}
    {@const percentageAI =
      d.reviews.map((r) => r.aiScore).reduce((p, c) => p + c) /
      d.reviews.length}
    {@const percentageHuman = 100 - percentageAI}
    {@const label = percentageAI > 50 ? "AI" : "Human"}
    {@const isAI = label.toLowerCase() == "ai"}
    <Card.Root class="gap-1 p-2 cursor-pointer" onclick={() => handleSelect(d)}>
      <div class="flex items-center gap-3">
        <div
          class="flex size-7 items-center justify-center rounded-lg bg-muted font-semibold"
        >
          {d.page}
        </div>
        <div class="flex-1">
          <div class="font-semibold">Page {d.page}</div>
          <div class="text-xs text-muted-foreground">
            {totalAI > 0
              ? `${totalAI}/${d.reviews.length} sentences AI detected`
              : "No AI detected sentences"}
          </div>
        </div>
        <Badge variant={percentageAI > 60 ? "destructive" : "secondary"}>
          {Math.round(isAI ? percentageAI : percentageHuman)}% {label}
        </Badge>
        <ChevronRightIcon class="size-4 text-muted-foreground" />
      </div>
      <Progress
        value={percentageAI}
        max={100}
        class="w-full {percentageAI <= max.human
          ? '**:data-[slot=progress-indicator]:bg-green-500'
          : percentageAI <= max.mix
            ? '**:data-[slot=progress-indicator]:bg-orange-500'
            : '**:data-[slot=progress-indicator]:bg-red-500'}"
      />
    </Card.Root>
  {/each}
</div>

<Dialog.Root
  open={!!selectedReviewPerPage}
  onOpenChange={(v) => {
    if (!v) selectedReviewPerPage = null;
  }}
>
  {#if selectedReviewPerPage}
    <Dialog.Content class="min-w-3xl! max-w-full">
      <Dialog.Header>
        <Dialog.Title>
          Sentences of Page {selectedReviewPerPage.page}
        </Dialog.Title>
      </Dialog.Header>
      <div class="max-h-96 overflow-y-auto -m-3 p-3">
        <div class="flex flex-col gap-3">
          {#each selectedReviewPerPage.reviews as r}
            {@const label = r.aiScore > 50 ? "AI" : "Human"}
            {@const isAI = label.toLowerCase() == "ai"}
            <Card.Root>
              <Card.Content>
                <div class="flex justify-between gap-3">
                  <div class="text-sm text-muted-foregroun">
                    {r.sentence}
                  </div>
                  <Badge variant={r.aiScore > 60 ? "destructive" : "secondary"}>
                    {label}
                    {Math.round(isAI ? r.aiScore : 100 - r.aiScore)}%
                  </Badge>
                </div>
              </Card.Content>
            </Card.Root>
          {/each}
        </div>
      </div>
    </Dialog.Content>
  {/if}
</Dialog.Root>
