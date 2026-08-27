import { cameras } from '../../data/mockData';
import './TacticalMap.css';

// A hand-tuned polyline suggesting a border trace across the sector, in 0-100 map space.
const BORDER_PATH = 'M0,12 C 14,10 22,26 30,24 S 46,10 54,16 S 68,34 76,30 S 92,14 100,20';

export default function TacticalMap() {
  return (
    <div className="tactical-map panel">
      <div className="tactical-map__head">
        <h2 className="eyebrow">Tactical overview</h2>
        <span className="eyebrow">Sectors 2 · 4 · 7</span>
      </div>

      <div className="tactical-map__stage">
        <svg className="tactical-map__contours" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,8 C20,4 40,14 60,8 S90,2 100,10" className="contour" />
          <path d="M0,26 C22,20 38,32 58,24 S88,20 100,28" className="contour" />
          <path d="M0,44 C18,40 42,50 62,42 S90,38 100,46" className="contour" />
          <path d={BORDER_PATH} className="border-line" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="tactical-map__sweep-wrap" aria-hidden="true">
          <div className="tactical-map__sweep" />
          <div className="tactical-map__ring tactical-map__ring--1" />
          <div className="tactical-map__ring tactical-map__ring--2" />
          <div className="tactical-map__ring tactical-map__ring--3" />
        </div>

        {cameras.map((cam) => (
          <div
            key={cam.id}
            className={`tactical-map__blip tactical-map__blip--${cam.status}`}
            style={{ left: `${cam.lat}%`, top: `${cam.lng}%` }}
          >
            {cam.status === 'critical' && <span className="tactical-map__blip-pulse" />}
            <span className="tactical-map__blip-dot" />
            <div className="tactical-map__tooltip">
              <span className="mono tactical-map__tooltip-id">{cam.id}</span>
              <span className="tactical-map__tooltip-label">{cam.label}</span>
              <span className="eyebrow">{cam.post}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="tactical-map__legend">
        <span><i className="status-dot nominal" /> Nominal</span>
        <span><i className="status-dot warn" /> Warning</span>
        <span><i className="status-dot critical" /> Critical</span>
        <span><i className="status-dot offline" /> Offline</span>
      </div>
    </div>
  );
}
