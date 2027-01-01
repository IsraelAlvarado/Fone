import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Analysis, ErrorCode } from '../../../shared/analysis.ts';
import { Lesson } from '../components/Lesson.tsx';
import { PhraseForm } from '../components/PhraseForm.tsx';
import { ProgressBar } from '../components/ProgressBar.tsx';
import { useHistory } from '../hooks/useHistory.ts';
import { useModel } from '../hooks/useModel.ts';
import { analyze } from '../lib/api.ts';
import { settings } from '../lib/settings.ts';
import { strings } from '../lib/strings.ts';

export function Practice() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const history = useHistory();
  const { model } = useModel();
  const [analysis, setAnalysis] = useState<Analysis | null>(state?.analysis ?? null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (value: string) => {
    setText(value);
    setError('');
    setLoading(true);
    try {
      const result = await analyze(value, model || undefined);
      history.add(value, result);
      setAnalysis(result);
    } catch (cause) {
      const code = (cause as Error).message as ErrorCode;
      setError(strings.errors[code] ?? strings.errors.INTERNAL_ERROR);
    } finally {
      setLoading(false);
    }
  };

  const close = () => {
    setAnalysis(null);
    setText('');
    navigate('/', { replace: true });
  };

  if (loading) {
    return (
      <div className="text-center py-5" role="status">
        <div className="spinner-grow text-success mb-3" />
        <p className="fw-black">{strings.analyzing}</p>
      </div>
    );
  }

  if (analysis) return <Lesson analysis={analysis} onClose={close} />;

  return (
    <div className="d-grid gap-4">
      <div className="d-flex align-items-center gap-3">
        <i className="bi bi-fire streak" aria-hidden="true" />
        <span className="fw-black text-nowrap">{`${strings.goal} ${history.todayCount}/${settings.dailyGoal}`}</span>
        <ProgressBar value={history.todayCount} max={settings.dailyGoal} label={strings.goal} />
      </div>
      {error && <div className="alert alert-danger mb-0" role="alert">{error}</div>}
      <PhraseForm onSubmit={submit} initialText={text} />
    </div>
  );
}
