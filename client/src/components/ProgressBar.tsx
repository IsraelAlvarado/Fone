export function ProgressBar({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div className="progress flex-grow-1" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
      <div className="progress-bar" style={{ width: `${Math.min(value / max, 1) * 100}%` }} />
    </div>
  );
}
