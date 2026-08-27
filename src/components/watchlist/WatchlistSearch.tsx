import { useMemo, useState } from 'react';
import { cameras, matches, watchlist } from '../../data/mockData';
import './WatchlistSearch.css';

type Kind = 'all' | 'face' | 'plate';

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toUTCString().slice(5, 22);
}

export default function WatchlistSearch() {
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<Kind>('all');

  const filtered = useMemo(() => {
    return watchlist.filter((entry) => {
      const matchesKind = kind === 'all' || entry.kind === kind;
      const matchesQuery =
        query.trim() === '' ||
        entry.reference.toLowerCase().includes(query.toLowerCase()) ||
        entry.label.toLowerCase().includes(query.toLowerCase()) ||
        entry.id.toLowerCase().includes(query.toLowerCase());
      return matchesKind && matchesQuery;
    });
  }, [query, kind]);

  const cameraLabel = (id: string) => cameras.find((c) => c.id === id)?.label ?? 'Unknown';
  const entryFor = (id: string) => watchlist.find((w) => w.id === id);

  return (
    <div className="watchlist-page">
      <section className="panel watchlist-search">
        <div className="watchlist-search__controls">
          <input
            className="watchlist-search__input mono"
            type="text"
            placeholder="Search by ID, plate, or reference..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search watchlist"
          />
          <div className="watchlist-search__tabs" role="tablist" aria-label="Filter by kind">
            {(['all', 'face', 'plate'] as Kind[]).map((k) => (
              <button
                key={k}
                role="tab"
                aria-selected={kind === k}
                className={`watchlist-search__tab${kind === k ? ' is-active' : ''}`}
                onClick={() => setKind(k)}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        <table className="watchlist-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Kind</th>
              <th>Reference</th>
              <th>Label</th>
              <th>Added by</th>
              <th>Risk</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="watchlist-table__empty">
                  No entries match this query. Adjust the search or filter above.
                </td>
              </tr>
            )}
            {filtered.map((entry) => (
              <tr key={entry.id}>
                <td className="mono">{entry.id}</td>
                <td className="watchlist-table__kind">{entry.kind}</td>
                <td className="mono">{entry.reference}</td>
                <td>{entry.label}</td>
                <td className="eyebrow">{entry.addedBy}</td>
                <td>
                  <span className={`risk-badge risk-badge--${entry.riskLevel}`}>{entry.riskLevel}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="panel watchlist-matches">
        <div className="watchlist-matches__head">
          <h2 className="eyebrow">Recent matches</h2>
        </div>
        <ul className="watchlist-matches__list">
          {matches.map((m) => {
            const entry = entryFor(m.watchlistId);
            return (
              <li key={m.id} className="watchlist-matches__item">
                <div className="watchlist-matches__row">
                  <span className="mono">{m.watchlistId}</span>
                  <span className={`risk-badge risk-badge--${entry?.riskLevel ?? 'low'}`}>
                    {Math.round(m.confidence * 100)}%
                  </span>
                </div>
                <p className="watchlist-matches__label">{entry?.label ?? 'Unknown entry'}</p>
                <p className="eyebrow">
                  {m.cameraId} · {cameraLabel(m.cameraId)} · {formatTime(m.timestamp)}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
