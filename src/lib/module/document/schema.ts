export interface DocumentsParams {
  orderBy?:
    | "name-asc"
    | "name-desc"
    | "uploadedAt-asc"
    | "uploadedAt-desc"
    | null
    | undefined;
  dateRange?: string | null | undefined;
}

export interface CreateDocument {
  title: string;
  filePath: string;
}

export interface UpdateDocument {
  id: string;
  title: string;
}

export interface RebuildDocument {
  id: string;
}

export interface DeleteDocument {
  id: string;
}
