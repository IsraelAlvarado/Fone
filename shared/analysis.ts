export type Register = 'formal' | 'neutral' | 'informal' | 'slang';

export interface Segment {
  english: string;
  ipa: string;
  pronunciation: string;
  translation: string;
  literal: string;
  register: Register;
  context: string;
}

export interface Analysis {
  segments: Segment[];
}

export interface PublicConfig {
  maxTextLength: number;
}

export interface ModelOption {
  id: string;
  name: string;
}

export interface ModelList {
  models: ModelOption[];
  defaultModel: string;
}

export type ErrorCode = 'MODEL_UNAVAILABLE' | 'INVALID_INPUT' | 'RATE_LIMITED' | 'PROVIDER_ERROR' | 'INTERNAL_ERROR';
