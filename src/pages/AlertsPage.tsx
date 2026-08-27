import StatusRibbon from '../components/layout/StatusRibbon';
import AlertsLog from '../components/alerts/AlertsLog';
import './page-shared.css';

export default function AlertsPage() {
  return (
    <div className="page">
      <StatusRibbon title="Event Log" subtitle="Full history of detections and alerts" />
      <div className="page__body">
        <AlertsLog />
      </div>
    </div>
  );
}
