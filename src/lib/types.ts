export type RRDataPoint = {
  timestamp: number;
  rr: number;
  confidence: number;
};

export type RRStatus = 'Normal' | 'Watch' | 'Critical';

export type VideoStatus = 'ok' | 'no_camera' | 'no_person' | 'low_signal';
