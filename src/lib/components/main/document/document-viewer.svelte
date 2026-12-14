<script lang="ts">
  import { DocumentGate, Viewer } from "@embedpdf/svelte/runtime";
  import { interactionPlugin } from "@embedpdf/svelte/interaction";
  import { RenderLayer, renderPlugin } from "@embedpdf/svelte/render";
  import { SelectionLayer, selectionPlugin } from "@embedpdf/svelte/selection";
  import { SearchLayer, searchPlugin } from "@embedpdf/svelte/search";
  import { Stage, stagePlugin } from "@embedpdf/svelte/stage";
  import { localEngine } from "@embedpdf/engine";
  import type { HTMLAttributes } from "svelte/elements";
  import DocumentViewerToolbar from "./document-viewer-toolbar.svelte";

  const engine = localEngine();
  const plugins = [
    stagePlugin({
      zoom: {
        mode: "fit-page",
      },
    }),
    renderPlugin(),
    interactionPlugin(),
    selectionPlugin(),
    searchPlugin(),
  ];

  interface Props extends HTMLAttributes<HTMLDivElement> {
    pdfUrl: string;
  }

  let { pdfUrl, ...rest }: Props = $props();
</script>

<Viewer
  {engine}
  {plugins}
  initialDocuments={[
    {
      source: {
        kind: "url",
        url: pdfUrl,
      },
    },
  ]}
>
  <div class="mb-2">
    <DocumentViewerToolbar url={pdfUrl} />
  </div>
  <div class="bg-muted/75" style="height: 500px" {...rest}>
    <DocumentGate>
      {#snippet fallback()}
        <div class="p-3">
          <p>Loading…</p>
        </div>
      {/snippet}
      <Stage style="height: 100%">
        <RenderLayer />
        <SelectionLayer />
        <SearchLayer />
      </Stage>
    </DocumentGate>
  </div>
</Viewer>
