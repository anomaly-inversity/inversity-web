import type { Document } from "#lib/type/entity.js";

export interface DocumentDetailLayoutProps {
  documents: Document[];
  onSeeDetail?: (document: Document) => void;
  onRename?: (document: Document) => void;
  onDownload?: (document: Document) => void;
  onDelete?: (document: Document) => void;
}
