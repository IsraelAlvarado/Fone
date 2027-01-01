import { Link } from 'react-router-dom';
import { useHistory } from '../hooks/useHistory.ts';
import { strings } from '../lib/strings.ts';

export function History() {
  const { entries, clear } = useHistory();

  return (
    <div className="d-grid gap-3">
      <h1 className="h3 fw-black">{strings.nav.history}</h1>
      {entries.length === 0 && <p className="text-secondary">{strings.emptyHistory}</p>}
      {entries.map((entry) => (
        <Link key={entry.date} to="/" state={{ analysis: entry.analysis }} className="tile p-3 text-reset text-decoration-none">
          <span className="d-block fw-black text-break" lang="en">{entry.text}</span>
          <span className="d-block text-secondary text-truncate">{entry.analysis.segments[0]?.translation}</span>
        </Link>
      ))}
      {entries.length > 0 && (
        <button type="button" className="btn btn-chunky btn-outline" onClick={clear}>
          {strings.clear}
        </button>
      )}
    </div>
  );
}
