<script lang="ts">
  import { DotIcon } from "@lucide/svelte";
  import DocumentActions from "./document-actions.svelte";
  import { documentStatusIndicatorBg } from "#lib/constant/document.ts";
  import { formatDate } from "#lib/utils/format.ts";
  import { storageUrl } from "#lib/utils/storage.ts";
  import type { DocumentDetailLayoutProps } from "./type/document-layout";

  let {
    documents,
    onRename,
    onDownload,
    onSeeDetail,
    onDelete,
  }: DocumentDetailLayoutProps = $props();
</script>

<div class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
  {#each documents as document (document.id)}
    <div class="rounded-lg bg-muted/35 p-3 border border-border/35">
      <div class="flex items-center gap-2">
        <a
          href="/doc/{document.id}"
          class="flex min-w-0 flex-1 items-center gap-2"
        >
          <img
            src={document.filePath.endsWith(".pdf")
              ? "/image/icon/pdf.png"
              : "/image/icon/doc.png"}
            alt={document.title}
            class="size-4"
          />
          <div class="flex-1 truncate min-w-0">
            {document.title}
          </div>
        </a>
        <DocumentActions
          onRename={() => onRename?.(document)}
          onDownload={() => onDownload?.(document)}
          onSeeDetail={() => onSeeDetail?.(document)}
          onDelete={() => onDelete?.(document)}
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
      <a href="/doc/{document.id}">
        <img
          src={document.thumbnailPath
            ? storageUrl(document.thumbnailPath)
            : "/image/fallback.jpg"}
          alt=""
          class="mt-3 h-44 w-full rounded-lg bg-muted object-cover object-center outline-none"
        />
      </a>
    </div>
  {/each}
</div>
