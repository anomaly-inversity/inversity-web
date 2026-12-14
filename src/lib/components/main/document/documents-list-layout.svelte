<script lang="ts">
  import { documentStatusIndicatorBg } from "#lib/constant/document.ts";
  import { formatBytes, formatDate } from "#lib/utils/format.ts";
  import * as Table from "../../ui/table";
  import DocumentActions from "./document-actions.svelte";
  import type { DocumentDetailLayoutProps } from "./type/document-layout";

  let {
    documents,
    onRename,
    onDelete,
    onSeeDetail,
    onDownload,
  }: DocumentDetailLayoutProps = $props();
</script>

<Table.Root>
  <Table.Header>
    <Table.Row>
      <Table.Head>Name</Table.Head>
      <Table.Head>Status</Table.Head>
      <Table.Head>Uploaded At</Table.Head>
      <Table.Head>Size</Table.Head>
      <Table.Head></Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each documents as document (document.id)}
      <Table.Row>
        <Table.Cell>
          <a href="/doc/{document.id}" class="flex items-center gap-2">
            <img
              src={document.filePath.endsWith(".pdf")
                ? "/image/icon/pdf.png"
                : "/image/icon/doc.png"}
              alt={document.title}
              class="size-4"
            />
            {document.title}
          </a>
        </Table.Cell>
        <Table.Cell class="text-sm text-muted-foreground">
          <div class="flex items-center gap-1">
            <div
              class="inline-block size-1.5 rounded-full {documentStatusIndicatorBg[
                document.status
              ]}"
            ></div>
            {document.status}
          </div>
        </Table.Cell>
        <Table.Cell class="text-muted-foreground"
          >{formatDate(document.createdAt)}</Table.Cell
        >
        <Table.Cell class="text-muted-foreground"
          >{document.fileSize
            ? formatBytes(document.fileSize)
            : "-"}</Table.Cell
        >
        <Table.Cell class="text-right">
          <DocumentActions
            onRename={() => onRename?.(document)}
            onDownload={() => onDownload?.(document)}
            onSeeDetail={() => onSeeDetail?.(document)}
            onDelete={() => onDelete?.(document)}
          />
        </Table.Cell>
      </Table.Row>
    {/each}
    <Table.Row></Table.Row>
  </Table.Body>
</Table.Root>
