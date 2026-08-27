export type CameraStatus = 'nominal' | 'warn' | 'critical' | 'offline';

export type AnalyticMode =
  | 'human_tracking'
  | 'vehicle_detection'
  | 'anpr'
  | 'virtual_fence'
  | 'face_detection'
  | 'night_vision';

export interface Camera {
  id: string;
  label: string;
  post: string;
  sector: string;
  status: CameraStatus;
  lat: number; // 0-100 relative position on the tactical map
  lng: number;
  activeModes: AnalyticMode[];
  isNight: boolean;
  lastFrameNote: string;
}

export type AlertSeverity = 'info' | 'warn' | 'critical';

export type AlertType =
  | 'Intrusion'
  | 'ANPR Match'
  | 'Face Match'
  | 'Loitering'
  | 'Unattended Object'
  | 'Fence Breach'
  | 'Night Movement';

export interface AlertEvent {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  cameraId: string;
  timestamp: string; // ISO
  summary: string;
  acknowledged: boolean;
}

export interface WatchlistEntry {
  id: string;
  kind: 'face' | 'plate';
  label: string;
  reference: string; // plate number or subject codename
  addedBy: string;
  riskLevel: 'low' | 'medium' | 'high';
}

export interface MatchResult {
  id: string;
  watchlistId: string;
  cameraId: string;
  timestamp: string;
  confidence: number;
}
