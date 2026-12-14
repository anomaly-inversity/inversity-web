import type {
  CreateDocument,
  DeleteDocument,
  DocumentsParams,
  RebuildDocument,
  UpdateDocument,
} from "#lib/module/document/schema.ts";
import { documentService } from "#lib/module/document/service.ts";
import { createMutation, createQuery } from "@tanstack/svelte-query";

export function useGetDocuments(params: DocumentsParams = {}) {
  const query = createQuery(() => ({
    queryKey: ["get-documents", params.orderBy, params.dateRange?.toString()],
    queryFn: async () => {
      return await documentService.getAll(params);
    },
  }));

  return { query };
}

export function useCreateDocument() {
  const mutation = createMutation(() => ({
    mutationKey: ["create-document"],
    mutationFn: async (data: CreateDocument) => {
      return await documentService.create(data);
    },
  }));

  return { mutation };
}

export function useUpdateDocument() {
  const mutation = createMutation(() => ({
    mutationKey: ["update-document"],
    mutationFn: async (data: UpdateDocument) => {
      return await documentService.update(data);
    },
  }));

  return { mutation };
}

export function useRebuildDocument() {
  const mutation = createMutation(() => ({
    mutationKey: ["rebuild-document"],
    mutationFn: async (data: RebuildDocument) => {
      return await documentService.rebuild(data);
    },
  }));

  return { mutation };
}

export function useDeleteDocument() {
  const mutation = createMutation(() => ({
    mutationKey: ["delete-document"],
    mutationFn: async (data: DeleteDocument) => {
      return await documentService.delete(data);
    },
  }));

  return { mutation };
}

export function useGetDocumentDetail({
  documentId,
}: { documentId?: string } = {}) {
  const query = createQuery(() => ({
    queryKey: ["get-document-detail", documentId],
    enabled: !!documentId,
    queryFn: async () => {
      return await documentService.getDetail(documentId!);
    },
  }));

  return { query };
}
