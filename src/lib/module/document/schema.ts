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
