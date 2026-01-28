export type DocumentStatus = 'PENDING' | 'PROCESSED' | 'ARCHIVED';

export interface Document {
  id: number;
  fileName: string;
  status: DocumentStatus;
  pageCount: number;
  metadata: Record<string, any>;
  createdAt: string;
}

export interface CreateDocumentDto {
  fileName: string;
  pageCount: number;
  metadata?: Record<string, any>;
}

export interface UpdateDocumentDto {
  status: DocumentStatus;
}

export interface DocumentStats {
  status: string;
  total_pages: string;
}
