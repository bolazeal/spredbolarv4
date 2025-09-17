// Common media types and utilities

export type MediaType = 'video' | 'image';

export interface MediaFile {
  uri: string;
  type: MediaType;
  mimeType: string;
  name: string;
  size: number;
  duration?: number; // for videos
  width?: number;
  height?: number;
}

export interface MediaValidationResult {
  isValid: boolean;
  error?: string;
  warnings?: string[];
}

export interface MediaValidationRules {
  maxFileSize: number; // in bytes
  allowedMimeTypes: string[];
  maxDuration?: number; // for videos, in seconds
  minDuration?: number; // for videos, in seconds
  maxResolution?: {
    width: number;
    height: number;
  };
}

export interface VideoPlaybackState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  isBuffering: boolean;
  isMuted: boolean;
  volume: number;
}

export interface VideoPlayerControls {
  play: () => void;
  pause: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
}