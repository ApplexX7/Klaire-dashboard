import { useState, FormEvent } from 'react';
import type { CreateDocumentDto } from '../types/document';

interface DocumentFormProps {
  onSubmit: (data: CreateDocumentDto) => Promise<void>;
}

export function DocumentForm({ onSubmit }: DocumentFormProps) {
  const [fileName, setFileName] = useState('');
  const [pageCount, setPageCount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!fileName || !pageCount) return;

    setIsSubmitting(true);
    try {
      await onSubmit({
        fileName,
        pageCount: parseInt(pageCount, 10),
        metadata: { source: 'manual' },
      });
      setFileName('');
      setPageCount('');
    } catch (error) {
      console.error('Error submitting document:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="document-form">
      <h2>Ajouter un document</h2>
      <div className="form-group">
        <label htmlFor="fileName">Nom du fichier</label>
        <input
          type="text"
          id="fileName"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          placeholder="ex: acte_vente.pdf"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="pageCount">Nombre de pages</label>
        <input
          type="number"
          id="pageCount"
          value={pageCount}
          onChange={(e) => setPageCount(e.target.value)}
          min="1"
          placeholder="ex: 12"
          required
        />
      </div>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Ajout...' : 'Ajouter'}
      </button>
    </form>
  );
}
