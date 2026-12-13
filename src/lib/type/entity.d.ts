export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export type DocumentStatus = "pending" | "inProgress" | "failed" | "success";

export interface Document {
  id: string;
  userId: string;
  title: string;
  filePath: string;
  aiSummary?: number;
  aiScore?: number;
  status: DocumentStatus;
  createdAt: string;
  updatedAt: string;
  thumbnailPath?: string;
  fileSize?: number;
  user?: User;
  reviews?: DocumentReview[];
}

export interface DocumentReview {
  id: number;
  documentId: string;
  sentence: string;
  aiScore: number;
  page: number;
  paragraph: number;
}
