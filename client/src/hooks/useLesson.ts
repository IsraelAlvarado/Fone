import { useState } from 'react';
import type { Analysis, ErrorCode } from '../../../shared/analysis.ts';
import { strings } from '../lib/strings.ts';
import { useHistory } from './useHistory.ts';

export function useLesson(initial?: Analysis) {
  const { add, todayCount } = useHistory();
  const [analysis, setAnalysis] = useState(initial ?? null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const start = async (title: string, request: () => Promise<Analysis>, localUrl?: string) => {
    setError('');
    setLoading(true);
    try {
      const result = await request();
      add(title, result);
      setAnalysis(localUrl ? { ...result, media: { kind: 'audio', url: localUrl } } : result);
    } catch (cause) {
      const code = (cause as Error).message as ErrorCode;
      setError(strings.errors[code] ?? strings.errors.INTERNAL_ERROR);
    } finally {
      setLoading(false);
    }
  };

  return { analysis, loading, error, todayCount, start, close: () => setAnalysis(null) };
}
