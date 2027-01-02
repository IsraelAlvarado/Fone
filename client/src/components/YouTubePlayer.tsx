import { useEffect, useRef, useState } from 'react';
import { settings } from '../lib/settings.ts';
import { strings } from '../lib/strings.ts';
import { loadYouTubeApi, playerState, type YouTubePlayerApi } from '../lib/youtube.ts';
import type { PlayerProps } from './MediaPlayer.tsx';

export function YouTubePlayer({ videoId, fragment, onTime, onEnd }: PlayerProps & { videoId: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [player, setPlayer] = useState<YouTubePlayerApi>();
  const listeners = useRef({ onTime, onEnd });

  useEffect(() => {
    listeners.current = { onTime, onEnd };
  });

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
          events: {
            onReady: () => active && setPlayer(instance),
            onStateChange: ({ data }: { data: number }) => data === playerState.ended && listeners.current.onEnd(),
          },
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
    if (fragment.stop) return player.pauseVideo();
    player.loadVideoById({
      videoId,
      startSeconds: fragment.start,
      endSeconds: fragment.end,
    });
  }, [player, fragment, videoId]);

  useEffect(() => {
    if (!player) return;
    const timer = setInterval(() => {
      if (player.getPlayerState() === playerState.playing) listeners.current.onTime(player.getCurrentTime());
    }, settings.sync.intervalMs);
    return () => clearInterval(timer);
  }, [player]);

  return <div ref={container} className="ratio ratio-16x9 tile overflow-hidden" aria-label={strings.player} />;
}
