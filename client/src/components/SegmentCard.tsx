import type { Segment } from '../../../shared/analysis.ts';
import { useSpeech } from '../hooks/useSpeech.ts';
import { settings } from '../lib/settings.ts';
import { strings } from '../lib/strings.ts';

interface Props {
  segment: Segment;
  onPlayOriginal?: () => void;
}

export function SegmentCard({ segment, onPlayOriginal }: Props) {
  const { supported, speak } = useSpeech();

  return (
    <article className="segment d-grid gap-3">
      <div className="tile p-3 p-sm-4">
        <p className="h3 fw-black text-break" lang="en">{segment.english}</p>
        <p className="text-secondary mb-3" lang="en-fonipa">{segment.ipa}</p>
        <div className="d-flex flex-wrap gap-2">
          {onPlayOriginal && (
            <button type="button" className="btn btn-chunky btn-brand" onClick={onPlayOriginal}>
              <i className="bi bi-play-fill me-2" aria-hidden="true" />
              {strings.original}
            </button>
          )}
          {supported && (
            <>
              <button type="button" className="btn btn-chunky btn-sound" onClick={() => speak(segment.english, settings.speech.rate)}>
                <i className="bi bi-volume-up-fill me-2" aria-hidden="true" />
                {strings.listen}
              </button>
              <button type="button" className="btn btn-chunky btn-outline" onClick={() => speak(segment.english, settings.speech.slowRate)}>
                <i className="bi bi-hourglass-split me-2" aria-hidden="true" />
                {strings.slow}
              </button>
            </>
          )}
        </div>
        {!supported && <small className="text-secondary">{strings.noSpeech}</small>}
      </div>
      <dl className="row g-3 mb-0">
        <div className="col-12 col-sm-6">
          <div className="tile p-3 h-100">
            <dt className="tile-label">{strings.pronunciation}</dt>
            <dd className="fs-5 mb-0">{segment.pronunciation}</dd>
          </div>
        </div>
        <div className="col-12 col-sm-6">
          <div className="tile p-3 h-100">
            <dt className="tile-label">{strings.translation}</dt>
            <dd className="fs-5 mb-0">{segment.translation}</dd>
            {segment.literal && <dd className="small text-secondary mt-2 mb-0">{`${strings.literal}: ${segment.literal}`}</dd>}
          </div>
        </div>
        <div className="col-12">
          <div className="tile p-3">
            <dt className="tile-label d-flex justify-content-between gap-2">
              {strings.context}
              <span className="badge rounded-pill text-bg-warning">{strings.registers[segment.register]}</span>
            </dt>
            <dd className="mb-0">{segment.context}</dd>
          </div>
        </div>
      </dl>
    </article>
  );
}
