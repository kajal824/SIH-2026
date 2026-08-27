import StatusRibbon from '../components/layout/StatusRibbon';
import TacticalMap from '../components/map/TacticalMap';
import { cameras } from '../data/mockData';
import './MapPage.css';

export default function MapPage() {
  const sectors = Array.from(new Set(cameras.map((c) => c.sector)));

  return (
    <div className="page">
      <StatusRibbon title="Tactical Map" subtitle="Live sector overview and camera positions" />
      <div className="page__body map-page__body">
        <TacticalMap />

        <aside className="panel map-page__sectors">
          <h2 className="eyebrow map-page__sectors-head">Sector breakdown</h2>
          <ul className="map-page__sector-list">
            {sectors.map((sector) => {
              const sectorCams = cameras.filter((c) => c.sector === sector);
              const worst = sectorCams.some((c) => c.status === 'critical')
                ? 'critical'
                : sectorCams.some((c) => c.status === 'warn')
                ? 'warn'
                : sectorCams.some((c) => c.status === 'offline')
                ? 'offline'
                : 'nominal';
              return (
                <li key={sector} className="map-page__sector">
                  <div className="map-page__sector-row">
                    <span className={`status-dot ${worst}`} />
                    <span className="map-page__sector-name">{sector}</span>
                    <span className="eyebrow">{sectorCams.length} cams</span>
                  </div>
                  <div className="map-page__sector-cams">
                    {sectorCams.map((c) => (
                      <span key={c.id} className="mono map-page__sector-cam">
                        {c.id}
                      </span>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
}
