import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Results } from '../components/Results.tsx';
import { PhraseForm } from '../components/PhraseForm.tsx';
import { Loading } from '../components/Loading.tsx';
import { useAnalysis } from '../hooks/useAnalysis.ts';
import { useModel } from '../hooks/useModel.ts';
import { analyze } from '../lib/api.ts';
import { strings } from '../lib/strings.ts';

export function Practice() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const request = useAnalysis(state?.analysis);
  const { model } = useModel();
  const [text, setText] = useState('');

  const submit = (value: string) => {
    setText(value);
    request.start(value, () => analyze(value, model || undefined));
  };

  const close = () => {
    request.close();
    setText('');
    navigate('/', { replace: true });
  };

  if (request.loading) return <Loading />;
  if (request.analysis) return <Results analysis={request.analysis} onClose={close} />;

  return (
    <div className="d-grid gap-4">
      {request.error && <div className="alert alert-danger mb-0" role="alert">{request.error}</div>}
      <PhraseForm onSubmit={submit} initialText={text} />
    </div>
  );
}
