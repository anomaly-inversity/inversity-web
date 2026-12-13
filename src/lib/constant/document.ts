import type { DocumentStatus } from "#lib/type/entity.js";

export const documentStatusIndicatorBg: Record<DocumentStatus, string> = {
  pending: "bg-orange-500",
  inProgress: "bg-blue-500",
  failed: "bg-red-500",
  success: "bg-green-500",
};
