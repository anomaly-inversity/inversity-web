export interface RequestPresignedURL {
  action: "get" | "put" | "delete";
  key: string;
  contentType?: string;
}

export interface PresignedURLResponse {
  url: string;
}
