import { api } from "#lib/network/api.ts";
import type { Success } from "#lib/type/api.js";
import type { Document } from "#lib/type/entity.js";
import type { CreateDocument, DocumentsParams } from "./schema";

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
  async getDetail(documentId: string) {
    const res = await api.client.get<Success<{ document: Document }>>(
      `/document/${documentId}`,
    );
    return res.data;
  },
};
