import React from 'react';

function formatTime(date) {
  if (!date) return '—';
  return date.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function Header({ lastSync, stats, loading, onRefresh }) {
  return (
    <header className="app-header">
      <div className="masthead">
        <p className="eyebrow">Product Information Management · Demo</p>
        <h1 className="masthead-title">Catálogo en sincronización</h1>
      </div>

      <div className="header-meta">
        <dl className="sync-info">
          <dt>Última sincronización</dt>
          <dd>{formatTime(lastSync)}</dd>
        </dl>

        <ul className="diff-list" aria-label="Cambios desde la última sincronización">
          <li><span className="diff-mark mark-new">+</span>{stats.added}<span className="diff-label">nuevos</span></li>
          <li><span className="diff-mark mark-mod">~</span>{stats.updated}<span className="diff-label">modif.</span></li>
          <li><span className="diff-mark mark-rm">−</span>{stats.removed}<span className="diff-label">elim.</span></li>
        </ul>

        <button
          className="btn-refresh"
          onClick={onRefresh}
          disabled={loading}
        >
          {loading ? 'Sincronizando' : 'Sincronizar'}
        </button>
      </div>
    </header>
  );
}
