import type { DocumentStats } from '../types/document';

interface StatisticsProps {
  stats: DocumentStats[];
}

const statusLabels: Record<string, string> = {
  PENDING: 'En attente',
  PROCESSED: 'Traité',
  ARCHIVED: 'Archivé',
};

const statusColors: Record<string, string> = {
  PENDING: '#fbbf24',
  PROCESSED: '#10b981',
  ARCHIVED: '#6b7280',
};

export function Statistics({ stats }: StatisticsProps) {
  return (
    <div className="statistics">
      <h2>Statistiques</h2>
      <div className="stats-grid">
        {stats.map((stat) => (
          <div
            key={stat.status}
            className="stat-card"
            style={{ borderLeftColor: statusColors[stat.status] }}
          >
            <div className="stat-label">{statusLabels[stat.status] || stat.status}</div>
            <div className="stat-value">{stat.total_pages} pages</div>
          </div>
        ))}
        {stats.length === 0 && (
          <p className="empty-state">Aucune statistique disponible</p>
        )}
      </div>
    </div>
  );
}
