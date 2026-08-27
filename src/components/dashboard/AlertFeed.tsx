import { alerts, cameras } from '../../data/mockData';
import AlertItem from './AlertItem';
import './AlertFeed.css';

export default function AlertFeed() {
  const cameraLabel = (id: string) => cameras.find((c) => c.id === id)?.label ?? 'Unknown';

  return (
    <aside className="alert-feed panel">
      <div className="alert-feed__head">
        <h2 className="eyebrow">Alert feed</h2>
        <span className="alert-feed__count mono">{alerts.filter((a) => !a.acknowledged).length} unacknowledged</span>
      </div>
      <ul className="alert-feed__list">
        {alerts.map((alert) => (
          <AlertItem key={alert.id} alert={alert} cameraLabel={cameraLabel(alert.cameraId)} />
        ))}
      </ul>
    </aside>
  );
}
