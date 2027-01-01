import type { Analysis, ErrorCode, ModelList, PublicConfig } from '../../../shared/analysis.ts';
import { settings } from './settings.ts';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${settings.apiUrl}${path}`, init);
  const data = await response.json();
  if (!response.ok) throw new Error(data.code satisfies ErrorCode);
  return data as T;
}

export const getConfig = () => request<PublicConfig>('/config');

export const getModels = () => request<ModelList>('/models');

export const analyzeLink = (url: string, model?: string) =>
  request<Analysis>('/songs/link', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url, model }),
  });

export const analyzeFile = (file: File, model?: string) => {
  const body = new FormData();
  if (model) body.append('model', model);
  body.append('file', file);
  return request<Analysis>('/songs/file', { method: 'POST', body });
};

export const analyze = (text: string, model?: string) =>
  request<Analysis>('/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model }),
  });
