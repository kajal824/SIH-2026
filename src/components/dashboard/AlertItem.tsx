import type { AlertEvent } from '../../types';
import './AlertItem.css';

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toUTCString().slice(17, 25);
}

interface Props {
  alert: AlertEvent;
  cameraLabel: string;
}

export default function AlertItem({ alert, cameraLabel }: Props) {
  return (
    <li className={`alert-item alert-item--${alert.severity}${alert.acknowledged ? ' is-ack' : ''}`}>
      <span className={`status-dot ${alert.severity === 'critical' ? 'critical' : alert.severity === 'warn' ? 'warn' : 'nominal'}`} />
      <div className="alert-item__body">
        <div className="alert-item__row">
          <span className="mono alert-item__time">{formatTime(alert.timestamp)}</span>
          <span className="alert-item__type">{alert.type}</span>
        </div>
        <p className="alert-item__summary">{alert.summary}</p>
        <p className="eyebrow alert-item__source">{alert.cameraId} · {cameraLabel}</p>
      </div>
    </li>
  );
}
