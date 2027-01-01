import { useCallback, useEffect, useRef, useState } from 'react';
import type { Media } from '../../../shared/analysis.ts';
import { strings } from '../lib/strings.ts';

interface Props {
  media: Media;
  start?: number;
  end?: number;
}

export function MediaPlayer({ media, start = 0, end }: Props) {
  const audio = useRef<HTMLAudioElement>(null);
  const [plays, setPlays] = useState(0);

  const playFragment = useCallback(() => {
    const element = audio.current;
    if (!element) return;
    element.currentTime = start;
    element.play().catch(() => undefined);
  }, [start]);

  useEffect(playFragment, [playFragment]);

  const stopAtEnd = () => {
    const element = audio.current;
    if (element && end && element.currentTime >= end) element.pause();
  };

  const repeat = () => (media.kind === 'audio' ? playFragment() : setPlays(plays + 1));

  return (
    <div className="d-grid gap-2">
      {media.kind === 'audio' ? (
        <audio ref={audio} src={media.url} className="w-100" controls onLoadedMetadata={playFragment} onTimeUpdate={stopAtEnd} />
      ) : (
        <div className="ratio ratio-16x9 tile overflow-hidden">
          <iframe
            key={`${start}-${plays}`}
            title={strings.player}
            src={`https://www.youtube-nocookie.com/embed/${media.videoId}?autoplay=1&rel=0&start=${Math.floor(start)}${end ? `&end=${Math.ceil(end)}` : ''}`}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      )}
      <button type="button" className="btn btn-chunky btn-outline" onClick={repeat}>
        <i className="bi bi-arrow-repeat me-2" aria-hidden="true" />
        {strings.repeat}
      </button>
    </div>
  );
}
