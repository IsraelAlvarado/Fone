import { useState } from 'react';
import type { Analysis } from '../../../shared/analysis.ts';
import { strings } from '../lib/strings.ts';
import { MediaPlayer } from './MediaPlayer.tsx';
import { ProgressBar } from './ProgressBar.tsx';
import { SegmentCard } from './SegmentCard.tsx';

export function Lesson({ analysis, onClose }: { analysis: Analysis; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const total = analysis.segments.length;
  const segment = analysis.segments[step];

  return (
    <div className="d-grid gap-4">
      <div className="d-flex align-items-center gap-3">
        <button type="button" className="btn-close" aria-label={strings.close} onClick={onClose} />
        <ProgressBar value={step} max={total} label={strings.appName} />
      </div>
      {segment ? (
        <>
          {analysis.media && <MediaPlayer media={analysis.media} start={segment.start} end={segment.end} />}
          <SegmentCard key={step} segment={segment} />
          <button type="button" className="btn btn-chunky btn-brand btn-lg" onClick={() => setStep(step + 1)}>
            {step + 1 < total ? strings.continue : strings.finish}
          </button>
        </>
      ) : (
        <div className="text-center d-grid gap-3 py-4">
          <i className="bi bi-trophy-fill trophy" aria-hidden="true" />
          <h2 className="fw-black">{strings.done}</h2>
          <p className="text-secondary">{strings.learned(total)}</p>
          <button type="button" className="btn btn-chunky btn-brand btn-lg" onClick={onClose}>
            {strings.newPhrase}
          </button>
        </div>
      )}
    </div>
  );
}
