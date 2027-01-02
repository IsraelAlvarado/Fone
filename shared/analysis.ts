export type Register = 'formal' | 'neutral' | 'informal' | 'slang';

export interface Segment {
  english: string;
  ipa: string;
  pronunciation: string;
  translation: string;
  literal: string;
  register: Register;
  context: string;
  start?: number;
  end?: number;
}

export type Media = { kind: 'audio'; url: string } | { kind: 'youtube'; videoId: string };

export interface Analysis {
  segments: Segment[];
  media?: Media;
}

export interface PublicConfig {
  maxTextLength: number;
  maxAudioMb: number;
  audioExtensions: string[];
}

export interface ModelOption {
  id: string;
  name: string;
}

export interface ModelList {
  models: ModelOption[];
  defaultModel: string;
}

export type ErrorCode = 'MODEL_UNAVAILABLE' | 'UNSUPPORTED_MEDIA' | 'FILE_TOO_LARGE' | 'NO_TRANSCRIPT' | 'INVALID_INPUT' | 'RATE_LIMITED' | 'QUOTA_EXCEEDED' | 'PROVIDER_ERROR' | 'INTERNAL_ERROR';
