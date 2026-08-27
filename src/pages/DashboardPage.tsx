import StatusRibbon from '../components/layout/StatusRibbon';
import CameraGrid from '../components/dashboard/CameraGrid';
import AlertFeed from '../components/dashboard/AlertFeed';
import './DashboardPage.css';

export default function DashboardPage() {
  return (
    <div className="page">
      <StatusRibbon title="IBVAP Command Console" subtitle="Intelligent Border Video Analytics Platform" />
      <div className="page__body dashboard-page__body">
        <CameraGrid />
        <AlertFeed />
      </div>
    </div>
  );
}
