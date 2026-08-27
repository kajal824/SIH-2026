import { systemStats } from '../../data/mockData';
import './StatusRibbon.css';

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toUTCString().slice(17, 25) + ' UTC';
}

interface Props {
  title: string;
  subtitle: string;
}

export default function StatusRibbon({ title, subtitle }: Props) {
  return (
    <header className="status-ribbon">
      <div className="status-ribbon__title">
        <h1>{title}</h1>
        <p className="eyebrow">{subtitle}</p>
      </div>
      <div className="status-ribbon__stats">
        <div className="status-ribbon__stat">
          <span className="eyebrow">Cameras</span>
          <span className="mono status-ribbon__value">
            {systemStats.camerasOnline}/{systemStats.camerasTotal}
          </span>
        </div>
        <div className="status-ribbon__divider" />
        <div className="status-ribbon__stat">
          <span className="eyebrow">Posts</span>
          <span className="mono status-ribbon__value">{systemStats.postsMonitored}</span>
        </div>
        <div className="status-ribbon__divider" />
        <div className="status-ribbon__stat">
          <span className="eyebrow">Active alerts</span>
          <span className="mono status-ribbon__value status-ribbon__value--alert">
            {systemStats.activeAlerts}
          </span>
        </div>
        <div className="status-ribbon__divider" />
        <div className="status-ribbon__stat">
          <span className="eyebrow">Last sync</span>
          <span className="mono status-ribbon__value">{formatTime(systemStats.lastSync)}</span>
        </div>
      </div>
    </header>
  );
}
