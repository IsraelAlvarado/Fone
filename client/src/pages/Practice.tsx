import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Lesson } from '../components/Lesson.tsx';
import { PhraseForm } from '../components/PhraseForm.tsx';
import { ProgressBar } from '../components/ProgressBar.tsx';
import { Loading } from '../components/Loading.tsx';
import { useLesson } from '../hooks/useLesson.ts';
import { useModel } from '../hooks/useModel.ts';
import { analyze } from '../lib/api.ts';
import { settings } from '../lib/settings.ts';
import { strings } from '../lib/strings.ts';

export function Practice() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const lesson = useLesson(state?.analysis);
  const { model } = useModel();
  const [text, setText] = useState('');

  const submit = (value: string) => {
    setText(value);
    lesson.start(value, () => analyze(value, model || undefined));
  };

  const close = () => {
    lesson.close();
    setText('');
    navigate('/', { replace: true });
  };

  if (lesson.loading) return <Loading />;
  if (lesson.analysis) return <Lesson analysis={lesson.analysis} onClose={close} />;

  return (
    <div className="d-grid gap-4">
      <div className="d-flex align-items-center gap-3">
        <i className="bi bi-fire streak" aria-hidden="true" />
        <span className="fw-black text-nowrap">{`${strings.goal} ${lesson.todayCount}/${settings.dailyGoal}`}</span>
        <ProgressBar value={lesson.todayCount} max={settings.dailyGoal} label={strings.goal} />
      </div>
      {lesson.error && <div className="alert alert-danger mb-0" role="alert">{lesson.error}</div>}
      <PhraseForm onSubmit={submit} initialText={text} />
    </div>
  );
}
