export type TreeMode = 'tree' | 'scattered';

export interface PhotoItem {
  id: number;
  filename: string;
  defaultUrl: string;
  customUrl?: string | null;
  caption: string;
  subtitle: string;
}

export type GestureKind = 'none' | 'open_palm' | 'closed_fist' | 'pinch' | 'point';

export interface HandControlState {
  active: boolean;
  loading: boolean;
  error: string | null;
  gesture: GestureKind;
  handDetected: boolean;
  // Normalized -1..1 offset from center for orbit/tilt
  palmX: number;
  palmY: number;
}

export interface TreeOffset {
  x: number;
  y: number;
  z: number;
}

export interface TitlePlacement {
  text: string;
  x: number; // px from left
  y: number; // px from top
}

export interface EndingLetterContent {
  salutation: string;
  body: string;
  signature: string;
  dateText: string;
}
