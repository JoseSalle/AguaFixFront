import { useEffect, useState } from 'react';
import { api } from '../api.js';

const SEVERITY = {
  low: { label: 'Baja', className: 'sev low' },
  medium: { label: 'Media', className: 'sev medium' },
  high: { label: 'Alta', className: 'sev high' },
};

const formatDate = (value) =>
  new Date(value).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' });

export default function ReportsPage({ onNew }) {
  const [reports, setReports] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getReports();
      setReports([...data].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <section>
      <div className="section-head">
        <h1>Reportes de fugas</h1>
        <div className="actions">
          <button className="secondary" onClick={load} disabled={loading}>
            Actualizar
          </button>
          <button className="primary" onClick={onNew}>
            Nuevo reporte
          </button>
        </div>
      </div>

      {error && <p className="alert error">{error}</p>}
      {loading && <p className="muted">Cargando reportes…</p>}
      {!loading && !error && reports.length === 0 && (
        <p className="empty">Todavía no hay reportes. Crea el primero.</p>
      )}

      <div className="grid">
        {reports.map((report) => {
          const sev = SEVERITY[report.severity] ?? SEVERITY.medium;
          return (
            <article key={report.id} className="card report">
              <a href={report.photoUrl} target="_blank" rel="noreferrer">
                <img src={report.photoUrl} alt={`Fuga en ${report.address}`} loading="lazy" />
              </a>
              <div className="report-body">
                <div className="report-meta">
                  <span className={sev.className}>{sev.label}</span>
                  <span className={report.isResolved ? 'status done' : 'status'}>
                    {report.isResolved ? 'Reparada' : 'Pendiente'}
                  </span>
                </div>
                <h3>{report.address}</h3>
                <p>{report.description}</p>
                <p className="muted small">
                  #{report.id} · {formatDate(report.createdAt)} · {report.reporterPhone}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
