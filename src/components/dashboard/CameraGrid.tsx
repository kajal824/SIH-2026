import { cameras } from '../../data/mockData';
import CameraTile from './CameraTile';
import './CameraGrid.css';

export default function CameraGrid() {
  return (
    <section className="camera-grid-section">
      <div className="camera-grid-section__head">
        <h2 className="eyebrow">Live camera grid</h2>
        <span className="eyebrow">{cameras.length} feeds configured</span>
      </div>
      <div className="camera-grid">
        {cameras.map((camera) => (
          <CameraTile key={camera.id} camera={camera} />
        ))}
      </div>
    </section>
  );
}
