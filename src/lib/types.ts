export type RRDataPoint = {
  timestamp: number;
  rr: number;
  confidence: number;
};

export type RRStatus = 'Normal' | 'Watch' | 'Critical';
