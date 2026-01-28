import { useState, useEffect } from 'react';
import './App.css';
import { DocumentForm } from './components/DocumentForm';
import { DocumentList } from './components/DocumentList';
import { Statistics } from './components/Statistics';
import { api } from './services/api';
import type { Document, CreateDocumentDto, DocumentStatus, DocumentStats } from './types/document';

function App() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [stats, setStats] = useState<DocumentStats[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      const [docsData, statsData] = await Promise.all([
        api.getDocuments(),
        api.getStats(),
      ]);
      setDocuments(docsData);
      setStats(statsData);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des données');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateDocument = async (data: CreateDocumentDto) => {
    await api.createDocument(data);
    await loadData();
  };

  const handleStatusChange = async (id: number, status: DocumentStatus) => {
    await api.updateDocumentStatus(id, { status });
    await loadData();
  };

  if (isLoading) {
    return (
      <div className="container">
        <div className="loading">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <header>
        <h1>Dashboard Documents Notariés</h1>
        <p>Klaire - Gestion de documents</p>
      </header>

      {error && <div className="error">{error}</div>}

      <Statistics stats={stats} />

      <div className="main-content">
        <DocumentForm onSubmit={handleCreateDocument} />
        <DocumentList
          documents={documents}
          onStatusChange={handleStatusChange}
        />
      </div>
    </div>
  );
}

export default App;
