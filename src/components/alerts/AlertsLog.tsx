import { useMemo, useState } from 'react';
import { alerts, cameras } from '../../data/mockData';
import type { AlertSeverity } from '../../types';
import './AlertsLog.css';

type Filter = 'all' | AlertSeverity;

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toUTCString().slice(5, 22) + ' UTC';
}

export default function AlertsLog() {
  const [filter, setFilter] = useState<Filter>('all');
  const cameraLabel = (id: string) => cameras.find((c) => c.id === id)?.label ?? 'Unknown';

  const rows = useMemo(
    () => alerts.filter((a) => filter === 'all' || a.severity === filter),
    [filter],
  );

  return (
    <section className="panel alerts-log">
      <div className="alerts-log__head">
        <h2 className="eyebrow">Event log</h2>
        <div className="alerts-log__filters" role="tablist" aria-label="Filter by severity">
          {(['all', 'critical', 'warn', 'info'] as Filter[]).map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              className={`alerts-log__filter${filter === f ? ' is-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <table className="alerts-log__table">
        <thead>
          <tr>
            <th>Time</th>
            <th>Severity</th>
            <th>Type</th>
            <th>Camera</th>
            <th>Summary</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((a) => (
            <tr key={a.id}>
              <td className="mono">{formatTime(a.timestamp)}</td>
              <td>
                <span className={`status-dot ${a.severity === 'critical' ? 'critical' : a.severity === 'warn' ? 'warn' : 'nominal'}`} />
              </td>
              <td>{a.type}</td>
              <td>
                <span className="mono">{a.cameraId}</span>
                <span className="eyebrow alerts-log__cam-label"> {cameraLabel(a.cameraId)}</span>
              </td>
              <td className="alerts-log__summary">{a.summary}</td>
              <td>
                <span className={`ack-badge${a.acknowledged ? ' is-ack' : ''}`}>
                  {a.acknowledged ? 'Acknowledged' : 'Pending'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
