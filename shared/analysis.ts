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

export type ErrorCode = 'INVALID_INPUT' | 'RATE_LIMITED' | 'PROVIDER_ERROR' | 'INTERNAL_ERROR';
