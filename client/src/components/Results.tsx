import { useEffect, useRef, useState } from 'react';
import type { Analysis } from '../../../shared/analysis.ts';
import { useSpeech, type VoiceKind } from '../hooks/useSpeech.ts';
import { settings } from '../lib/settings.ts';
import { strings } from '../lib/strings.ts';
import { MediaPlayer, type Fragment } from './MediaPlayer.tsx';
import { SegmentCard } from './SegmentCard.tsx';

const modes = [
  { kind: 'original', label: strings.continuousOriginal, button: 'btn-brand' },
  { kind: 'translation', label: strings.continuousTranslation, button: 'btn-sound' },
] as const;

export function Results({ analysis, onClose }: { analysis: Analysis; onClose: () => void }) {
  const { media, segments } = analysis;
  const { supported, speak, stop } = useSpeech();
  const [fragment, setFragment] = useState<Fragment>();
  const [active, setActive] = useState(-1);
  const [mode, setMode] = useState<VoiceKind | null>(null);
  const player = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);

  const send = (command: Omit<Fragment, 'id'>) => setFragment((previous) => ({ ...command, id: (previous?.id ?? 0) + 1 }));

  const halt = () => {
    stop();
    if (media) send({ start: 0, stop: true });
  };

  const read = (kind: VoiceKind, index: number) => {
    const segment = segments[index];
    if (!segment) return setMode(null);
    setActive(index);
    const text = kind === 'original' ? segment.english : segment.translation;
    speak(text, kind, settings.speech.rate, () => read(kind, index + 1));
  };

  const toggle = (kind: VoiceKind) => {
    halt();
    if (mode === kind) return setMode(null);
    setMode(kind);
    const from = Math.max(active, 0);
    if (kind === 'original' && media) return send({ start: segments[from]?.start ?? 0 });
    read(kind, from);
  };

  const playOriginal = (index: number) => {
    const { start = 0, end } = segments[index] ?? {};
    const continuous = mode === 'original';
    stop();
    if (!continuous) setMode(null);
    setActive(index);
    send({ start, end: continuous ? undefined : end });
  };

  const listen = (text: string, rate: number) => {
    halt();
    setMode(null);
    speak(text, 'original', rate);
  };

  const follow = (time: number) => {
    const end = fragment?.end;
    if (mode === 'translation' || (end && Math.abs(time - end) < settings.sync.edgeSeconds)) return;
    setActive(segments.findLastIndex(({ start }) => start !== undefined && start <= time));
  };

  const finish = () => setMode((value) => (value === 'original' ? null : value));

  useEffect(() => {
    const item = items.current[active];
    if (!mode || !item) return;
    item.style.scrollMarginTop = `${player.current?.offsetHeight ?? 0}px`;
    item.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [active, mode]);

  return (
    <div className="d-grid gap-3">
      <div className="d-flex justify-content-between align-items-center gap-3">
        <h1 className="h3 fw-black mb-0">{strings.results}</h1>
        <button type="button" className="btn-close" aria-label={strings.close} onClick={onClose} />
      </div>
      <div ref={player} className="player d-grid gap-2">
        {media && <MediaPlayer media={media} fragment={fragment} onTime={follow} onEnd={finish} />}
        <div className="row g-2">
          {modes
            .filter(({ kind }) => supported || (kind === 'original' && media))
            .map(({ kind, label, button }) => (
              <div key={kind} className="col">
                <button type="button" className={`btn btn-chunky ${button} w-100 h-100`} aria-pressed={mode === kind} onClick={() => toggle(kind)}>
                  <i className={`bi ${mode === kind ? 'bi-pause-fill' : 'bi-collection-play-fill'} me-2`} aria-hidden="true" />
                  {mode === kind ? strings.pause : label}
                </button>
              </div>
            ))}
        </div>
      </div>
      {segments.map((segment, index) => (
        <div
          key={index}
          ref={(element) => {
            items.current[index] = element;
          }}
          className={`segment ${index === active ? 'segment-active' : ''}`}
          aria-current={index === active || undefined}
        >
          <SegmentCard
            segment={segment}
            onPlayOriginal={media && (() => playOriginal(index))}
            onListen={supported ? (rate) => listen(segment.english, rate) : undefined}
          />
        </div>
      ))}
    </div>
  );
}
