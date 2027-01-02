import { useCallback, useEffect, useRef } from 'react';
import type { Media } from '../../../shared/analysis.ts';
import { YouTubePlayer } from './YouTubePlayer.tsx';

export interface Fragment {
  id: number;
  start: number;
  end?: number;
}

export function MediaPlayer({ media, fragment }: { media: Media; fragment?: Fragment }) {
  const audio = useRef<HTMLAudioElement>(null);
  const stopAt = useRef<number>(undefined);

  const playFragment = useCallback(() => {
    const element = audio.current;
    if (!element || !fragment) return;
    stopAt.current = fragment.end;
    element.currentTime = fragment.start;
    element.play().catch(() => undefined);
  }, [fragment]);

  useEffect(playFragment, [playFragment]);

  const stopAtEnd = () => {
    const element = audio.current;
    if (!element || !stopAt.current || element.currentTime < stopAt.current) return;
    stopAt.current = undefined;
    element.pause();
  };

  if (media.kind === 'audio') {
    return <audio ref={audio} src={media.url} className="w-100" controls onTimeUpdate={stopAtEnd} />;
  }

  return <YouTubePlayer videoId={media.videoId} fragment={fragment} />;
}
