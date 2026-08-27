import StatusRibbon from '../components/layout/StatusRibbon';
import WatchlistSearch from '../components/watchlist/WatchlistSearch';
import './page-shared.css';

export default function WatchlistPage() {
  return (
    <div className="page">
      <StatusRibbon title="Watchlist" subtitle="Face and vehicle plate reference database" />
      <div className="page__body">
        <WatchlistSearch />
      </div>
    </div>
  );
}
