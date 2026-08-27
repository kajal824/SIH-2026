import { HashRouter, Routes, Route } from 'react-router-dom';
import NavRail from './components/layout/NavRail';
import DashboardPage from './pages/DashboardPage';
import MapPage from './pages/MapPage';
import WatchlistPage from './pages/WatchlistPage';
import AlertsPage from './pages/AlertsPage';
import './App.css';

export default function App() {
  return (
    <HashRouter>
      <div className="app-shell">
        <NavRail />
        <main className="app-shell__main">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/watchlist" element={<WatchlistPage />} />
            <Route path="/alerts" element={<AlertsPage />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}
