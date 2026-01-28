import type { Document, CreateDocumentDto, UpdateDocumentDto, DocumentStats } from '../types/document';

const API_BASE_URL = 'http://localhost:3000';

export const api = {
  async getDocuments(): Promise<Document[]> {
    const response = await fetch(`${API_BASE_URL}/documents`);
    if (!response.ok) throw new Error('Failed to fetch documents');
    return response.json();
  },

  async createDocument(data: CreateDocumentDto): Promise<Document> {
    const response = await fetch(`${API_BASE_URL}/documents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create document');
    return response.json();
  },

  async updateDocumentStatus(id: number, data: UpdateDocumentDto): Promise<Document> {
    const response = await fetch(`${API_BASE_URL}/documents/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update document');
    return response.json();
  },

  async getStats(): Promise<DocumentStats[]> {
    const response = await fetch(`${API_BASE_URL}/documents/stats`);
    if (!response.ok) throw new Error('Failed to fetch stats');
    return response.json();
  },
};
