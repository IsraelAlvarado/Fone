import { useEffect, useRef, useState } from 'react';
import { strings } from '../lib/strings.ts';
import { loadYouTubeApi, type YouTubePlayerApi } from '../lib/youtube.ts';
import type { Fragment } from './MediaPlayer.tsx';

export function YouTubePlayer({ videoId, fragment }: { videoId: string; fragment?: Fragment }) {
  const container = useRef<HTMLDivElement>(null);
  const [player, setPlayer] = useState<YouTubePlayerApi>();

  useEffect(() => {
    const parent = container.current!;
    const target = parent.appendChild(document.createElement('div'));
    let instance: YouTubePlayerApi | undefined;
    let active = true;

    loadYouTubeApi()
      .then(({ Player }) => {
        if (!active) return;
        instance = new Player(target, {
          videoId,
          host: 'https://www.youtube-nocookie.com',
          width: '100%',
          height: '100%',
          playerVars: { rel: 0 },
          events: { onReady: () => active && setPlayer(instance) },
        });
      })
      .catch(() => undefined);

    return () => {
      active = false;
      setPlayer(undefined);
      instance?.destroy();
      parent.replaceChildren();
    };
  }, [videoId]);

  useEffect(() => {
    if (!player || !fragment) return;
    player.loadVideoById({
      videoId,
      startSeconds: fragment.start,
      endSeconds: fragment.end,
    });
  }, [player, fragment, videoId]);

  return <div ref={container} className="ratio ratio-16x9 tile overflow-hidden" aria-label={strings.player} />;
}
