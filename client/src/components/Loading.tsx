import { strings } from '../lib/strings.ts';

export function Loading() {
  return (
    <div className="text-center py-5" role="status">
      <div className="spinner-grow text-success mb-3" />
      <p className="fw-black">{strings.analyzing}</p>
    </div>
  );
}
