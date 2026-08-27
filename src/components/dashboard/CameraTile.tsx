import type { Camera } from '../../types';
import './CameraTile.css';

const MODE_LABELS: Record<string, string> = {
  human_tracking: 'HUMAN',
  vehicle_detection: 'VEHICLE',
  anpr: 'ANPR',
  virtual_fence: 'FENCE',
  face_detection: 'FACE',
  night_vision: 'IR',
};

interface Props {
  camera: Camera;
}

export default function CameraTile({ camera }: Props) {
  const isOffline = camera.status === 'offline';

  return (
    <article className={`camera-tile camera-tile--${camera.status}`}>
      <div className={`camera-tile__feed${camera.isNight ? ' is-night' : ''}${isOffline ? ' is-offline' : ''}`}>
        <span className="camera-tile__bracket camera-tile__bracket--tl" />
        <span className="camera-tile__bracket camera-tile__bracket--tr" />
        <span className="camera-tile__bracket camera-tile__bracket--bl" />
        <span className="camera-tile__bracket camera-tile__bracket--br" />

        {isOffline ? (
          <div className="camera-tile__offline">
            <span className="eyebrow">Signal lost</span>
          </div>
        ) : (
          <>
            <div className="camera-tile__rec">
              <span className="status-dot critical pulse" />
              <span className="mono">LIVE</span>
            </div>
            <div className="camera-tile__modes">
              {camera.activeModes.map((m) => (
                <span key={m} className="camera-tile__mode mono">
                  {MODE_LABELS[m]}
                </span>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="camera-tile__meta">
        <div className="camera-tile__meta-row">
          <span className={`status-dot ${camera.status}`} />
          <span className="mono camera-tile__id">{camera.id}</span>
        </div>
        <p className="camera-tile__label">{camera.label}</p>
        <p className="eyebrow camera-tile__post">{camera.post} · {camera.sector}</p>
      </div>
    </article>
  );
}
