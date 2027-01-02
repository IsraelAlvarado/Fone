import { useCallback, useEffect, useRef } from 'react';
import type { Media } from '../../../shared/analysis.ts';
import { YouTubePlayer } from './YouTubePlayer.tsx';

export interface Fragment {
  id: number;
  start: number;
  end?: number;
  stop?: boolean;
}

export interface PlayerProps {
  fragment?: Fragment;
  onTime: (seconds: number) => void;
  onEnd: () => void;
}

export function MediaPlayer({ media, fragment, onTime, onEnd }: PlayerProps & { media: Media }) {
  const audio = useRef<HTMLAudioElement>(null);
  const stopAt = useRef<number>(undefined);

  const playFragment = useCallback(() => {
    const element = audio.current;
    if (!element || !fragment) return;
    if (fragment.stop) return element.pause();
    stopAt.current = fragment.end;
    element.currentTime = fragment.start;
    element.play().catch(() => undefined);
  }, [fragment]);

  useEffect(playFragment, [playFragment]);

  const update = () => {
    const element = audio.current;
    if (!element) return;
    onTime(element.currentTime);
    if (!stopAt.current || element.currentTime < stopAt.current) return;
    stopAt.current = undefined;
    element.pause();
  };

  if (media.kind === 'audio') {
    return <audio ref={audio} src={media.url} className="w-100" controls onTimeUpdate={update} onEnded={onEnd} />;
  }

  return <YouTubePlayer videoId={media.videoId} fragment={fragment} onTime={onTime} onEnd={onEnd} />;
}
