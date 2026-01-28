import type { Document, DocumentStatus } from '../types/document';

interface DocumentListProps {
  documents: Document[];
  onStatusChange: (id: number, status: DocumentStatus) => Promise<void>;
}

const statusColors: Record<DocumentStatus, string> = {
  PENDING: '#fbbf24',
  PROCESSED: '#10b981',
  ARCHIVED: '#6b7280',
};

const statusLabels: Record<DocumentStatus, string> = {
  PENDING: 'En attente',
  PROCESSED: 'Traité',
  ARCHIVED: 'Archivé',
};

export function DocumentList({ documents, onStatusChange }: DocumentListProps) {
  return (
    <div className="document-list">
      <h2>Documents ({documents.length})</h2>
      {documents.length === 0 ? (
        <p className="empty-state">Aucun document pour le moment</p>
      ) : (
        <div className="documents-grid">
          {documents.map((doc) => (
            <div key={doc.id} className="document-card">
              <div className="document-header">
                <h3>{doc.fileName}</h3>
                <span
                  className="status-badge"
                  style={{ backgroundColor: statusColors[doc.status] }}
                >
                  {statusLabels[doc.status]}
                </span>
              </div>
              <div className="document-info">
                <p>
                  <strong>Pages:</strong> {doc.pageCount}
                </p>
                <p className="date">
                  {new Date(doc.createdAt).toLocaleDateString('fr-FR')}
                </p>
              </div>
              <div className="document-actions">
                <label htmlFor={`status-${doc.id}`}>Changer le statut:</label>
                <select
                  id={`status-${doc.id}`}
                  value={doc.status}
                  onChange={(e) =>
                    onStatusChange(doc.id, e.target.value as DocumentStatus)
                  }
                >
                  <option value="PENDING">En attente</option>
                  <option value="PROCESSED">Traité</option>
                  <option value="ARCHIVED">Archivé</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
