import { useCallback, useEffect, useRef } from 'react';
import type { Media } from '../../../shared/analysis.ts';
import { strings } from '../lib/strings.ts';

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

  const params = new URLSearchParams({ rel: '0' });
  if (fragment) {
    params.set('autoplay', '1');
    params.set('start', String(Math.floor(fragment.start)));
    if (fragment.end) params.set('end', String(Math.ceil(fragment.end)));
  }

  return (
    <div className="ratio ratio-16x9 tile overflow-hidden">
      <iframe
        key={fragment?.id}
        title={strings.player}
        src={`https://www.youtube-nocookie.com/embed/${media.videoId}?${params}`}
        allow="autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}
