import { api } from "#lib/network/api.ts";
import type { Success } from "#lib/type/api.js";
import type { Document } from "#lib/type/entity.js";
import type {
  CreateDocument,
  DeleteDocument,
  DocumentsParams,
  RebuildDocument,
  UpdateDocument,
} from "./schema";

export const documentService = {
  async getAll(params: DocumentsParams = {}) {
    const res = await api.client.get<Success<{ documents: Document[] }>>(
      "/document",
      {
        params,
      },
    );
    return res.data;
  },
  async create(data: CreateDocument) {
    const res = await api.client.post<Success<{ document: Document }>>(
      "/document",
      data,
    );
    return res.data;
  },
  async update(data: UpdateDocument) {
    const res = await api.client.patch<Success<{ document: Document }>>(
      `/document/${data.id}`,
      data,
    );
    return res.data;
  },
  async rebuild(data: RebuildDocument) {
    const res = await api.client.post<Success<{ document: Document }>>(
      `/document/${data.id}/rebuild`,
    );
    return res.data;
  },
  async getDetail(documentId: string) {
    const res = await api.client.get<Success<{ document: Document }>>(
      `/document/${documentId}`,
    );
    return res.data;
  },
  async delete(data: DeleteDocument) {
    const res = await api.client.delete<Success<{ document?: Document }>>(
      `/document/${data.id}`,
    );
    return res.data;
  },
};
