<script lang="ts">
  import Button from "#lib/components/ui/button/button.svelte";
  import {
    ChevronDownIcon,
    ChevronUpIcon,
    DownloadIcon,
    EllipsisVerticalIcon,
    MinusIcon,
    PlusIcon,
    PrinterIcon,
    SearchIcon,
    XIcon,
  } from "@lucide/svelte";
  import { useStage, useStageState } from "@embedpdf/svelte/stage";
  import { saveFile, useDocuments } from "@embedpdf/svelte/runtime";
  import { useSearch, useSearchState } from "@embedpdf/svelte/search";
  import * as DropdownMenu from "../../ui/dropdown-menu";
  import Badge from "#lib/components/ui/badge/badge.svelte";
  import Input from "#lib/components/ui/input/input.svelte";

  interface Props {
    url: string;
  }

  let { url }: Props = $props();

  let showSearch = $state(false);

  const documents = useDocuments();
  const stage = useStage();
  const stageState = useStageState();
  const search = useSearch();
  const searchState = useSearchState();

  async function save() {
    let filename = url.split(/[\\/]/).pop();
    if (!filename) {
      filename = crypto.randomUUID();
    }
    if (!filename.endsWith(".pdf")) {
      filename = `${filename}.pdf`;
    }

    saveFile(await documents.download(), filename);
  }

  async function print() {
    await documents.print();
  }

  function onPageChange(
    e: Event & { currentTarget: EventTarget & { value: string } },
  ) {
    try {
      let page = Number(e.currentTarget.value);
      page =
        page <= 1
          ? 1
          : page >= stageState.pageCount
            ? stageState.pageCount
            : page;
      stage.goToPage(page - 1);
    } catch (_) {
      stage.goToPage(0);
    }
  }
</script>

<div class="relative flex flex-col">
  <div class="flex items-center justify-between">
    <div class="flex items-center">
      <Button
        variant="ghost"
        size="icon-sm"
        onclick={() => (showSearch = !showSearch)}
      >
        <SearchIcon />
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        disabled={stageState.currentPageIndex <= 0}
        onclick={() => stage.previousPage()}
      >
        <ChevronUpIcon />
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        disabled={stageState.currentPageIndex >= stageState.pageCount - 1}
        onclick={() => stage.nextPage()}
      >
        <ChevronDownIcon />
      </Button>
      <Badge variant="ghost" class="bg-transparent! text-foreground!">
        <input
          value={stageState.currentPageIndex + 1}
          type="number"
          class="ring-none! w-7 [appearance:textfield] rounded-xs border p-0 text-center outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          max={stageState.pageCount}
          min={1}
          onchange={onPageChange}
        />
        <span class="mr-0.5 text-muted-foreground">/</span>
        {stageState.pageCount}
      </Badge>
      <div class="mx-2 h-4 border-l"></div>
      <Button variant="ghost" size="icon-sm" onclick={save}>
        <DownloadIcon />
      </Button>
      <Button variant="ghost" size="icon-sm" onclick={print}>
        <PrinterIcon />
      </Button>
    </div>
    <div class="flex items-center">
      <Button variant="ghost" size="icon-sm" onclick={() => stage.zoomOut()}>
        <MinusIcon />
      </Button>
      <Badge variant="ghost" class="pointer-events-none">
        {Math.round(stageState.zoomLevel * 100)}%
      </Badge>
      <Button variant="ghost" size="icon-sm" onclick={() => stage.zoomIn()}>
        <PlusIcon />
      </Button>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          <Button variant="ghost" size="icon-sm">
            <EllipsisVerticalIcon />
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item onclick={() => stage.fitAutomatic()}
            >Automatic</DropdownMenu.Item
          >
          <DropdownMenu.Item onclick={() => stage.fitWidth()}
            >Fit Width</DropdownMenu.Item
          >
          <DropdownMenu.Item onclick={() => stage.fitPage()}
            >Fit Page</DropdownMenu.Item
          >
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </div>
  </div>
  {#if showSearch}
    <div
      class="absolute right-3 -bottom-5 z-5 flex translate-y-full items-center rounded-lg bg-card p-2"
    >
      <Input
        placeholder="Search"
        oninput={(e) => search.search({ text: e.currentTarget.value })}
      />
      <div class="w-20">
        {#if searchState.hitCount > 0}
          <span
            class="mr-2 ml-2 text-xs whitespace-nowrap text-muted-foreground"
          >
            {searchState.activeHitIndex + 1} of {searchState.hitCount}
          </span>
        {/if}
      </div>
      <Button
        variant="ghost"
        size="icon-sm"
        disabled={stageState.currentPageIndex <= 0}
        onclick={() => search.previousHit()}
      >
        <ChevronUpIcon />
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        disabled={stageState.currentPageIndex >= stageState.pageCount - 1}
        onclick={() => search.nextHit()}
      >
        <ChevronDownIcon />
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        onclick={() =>
          search.search({ text: "" }).then(() => (showSearch = false))}
      >
        <XIcon />
      </Button>
    </div>
  {/if}
</div>
