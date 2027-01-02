import { useState } from 'react';
import type { Analysis, Segment } from '../../../shared/analysis.ts';
import { strings } from '../lib/strings.ts';
import { MediaPlayer, type Fragment } from './MediaPlayer.tsx';
import { SegmentCard } from './SegmentCard.tsx';

export function Results({ analysis, onClose }: { analysis: Analysis; onClose: () => void }) {
  const [fragment, setFragment] = useState<Fragment>();
  const { media, segments } = analysis;

  const play = ({ start = 0, end }: Segment) => setFragment((previous) => ({ start, end, id: (previous?.id ?? 0) + 1 }));

  return (
    <div className="d-grid gap-3">
      <div className="d-flex justify-content-between align-items-center gap-3">
        <h1 className="h3 fw-black mb-0">{strings.results}</h1>
        <button type="button" className="btn-close" aria-label={strings.close} onClick={onClose} />
      </div>
      {media && (
        <div className="player">
          <MediaPlayer media={media} fragment={fragment} />
        </div>
      )}
      {segments.map((segment, index) => (
        <SegmentCard key={index} segment={segment} onPlayOriginal={media && (() => play(segment))} />
      ))}
    </div>
  );
}
