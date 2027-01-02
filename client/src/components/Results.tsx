import { useEffect, useRef, useState } from 'react';
import type { Analysis } from '../../../shared/analysis.ts';
import { settings } from '../lib/settings.ts';
import { strings } from '../lib/strings.ts';
import { MediaPlayer, type Fragment } from './MediaPlayer.tsx';
import { SegmentCard } from './SegmentCard.tsx';

export function Results({ analysis, onClose }: { analysis: Analysis; onClose: () => void }) {
  const { media, segments } = analysis;
  const [fragment, setFragment] = useState<Fragment>();
  const [active, setActive] = useState(-1);
  const [continuous, setContinuous] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);

  const send = (command: Omit<Fragment, 'id'>) => setFragment((previous) => ({ ...command, id: (previous?.id ?? 0) + 1 }));

  const playFrom = (index: number) => {
    const { start = 0, end } = segments[index] ?? {};
    setActive(index);
    send({ start, end: continuous ? undefined : end });
  };

  const toggleContinuous = () => {
    const start = segments[active]?.start ?? 0;
    setContinuous(!continuous);
    send({ start, stop: continuous });
  };

  const follow = (time: number) => {
    const end = fragment?.end;
    if (end && Math.abs(time - end) < settings.sync.edgeSeconds) return;
    setActive(segments.findLastIndex(({ start }) => start !== undefined && start <= time));
  };

  const finish = () => setContinuous(false);

  useEffect(() => {
    const item = items.current[active];
    if (!continuous || !item) return;
    item.style.scrollMarginTop = `${player.current?.offsetHeight ?? 0}px`;
    item.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [active, continuous]);

  return (
    <div className="d-grid gap-3">
      <div className="d-flex justify-content-between align-items-center gap-3">
        <h1 className="h3 fw-black mb-0">{strings.results}</h1>
        <button type="button" className="btn-close" aria-label={strings.close} onClick={onClose} />
      </div>
      {media && (
        <div ref={player} className="player d-grid gap-2">
          <MediaPlayer media={media} fragment={fragment} onTime={follow} onEnd={finish} />
          <button type="button" className="btn btn-chunky btn-brand" aria-pressed={continuous} onClick={toggleContinuous}>
            <i className={`bi ${continuous ? 'bi-pause-fill' : 'bi-collection-play-fill'} me-2`} aria-hidden="true" />
            {continuous ? strings.pause : strings.continuous}
          </button>
        </div>
      )}
      {segments.map((segment, index) => (
        <div
          key={index}
          ref={(element) => {
            items.current[index] = element;
          }}
          className={`segment ${index === active ? 'segment-active' : ''}`}
          aria-current={index === active || undefined}
        >
          <SegmentCard segment={segment} onPlayOriginal={media && (() => playFrom(index))} />
        </div>
      ))}
    </div>
  );
}
