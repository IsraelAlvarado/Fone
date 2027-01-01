import { useCallback, useEffect, useState } from 'react';
import type { ErrorCode, ModelList } from '../../../shared/analysis.ts';
import { useModel } from '../hooks/useModel.ts';
import { getModels } from '../lib/api.ts';
import { strings } from '../lib/strings.ts';

export function Configuration() {
  const { model, select } = useModel();
  const [list, setList] = useState<ModelList>();
  const [error, setError] = useState('');

  const load = useCallback(() => {
    setError('');
    getModels()
      .then(setList)
      .catch((cause: Error) => setError(strings.errors[cause.message as ErrorCode] ?? strings.errors.INTERNAL_ERROR));
  }, []);

  useEffect(load, [load]);

  const options = list && [
    { id: '', name: strings.defaultModel(list.defaultModel) },
    ...list.models,
  ];

  return (
    <div className="d-grid gap-3">
      <h1 className="h3 fw-black">{strings.nav.configuration}</h1>
      {error && (
        <div className="alert alert-danger d-flex justify-content-between align-items-center gap-2 mb-0" role="alert">
          {error}
          <button type="button" className="btn btn-chunky btn-outline" onClick={load}>
            {strings.retry}
          </button>
        </div>
      )}
      {!list && !error && <div className="spinner-border text-success mx-auto" role="status" aria-label={strings.loadingModels} />}
      {options && (
        <fieldset className="d-grid gap-2">
          <legend className="tile-label">{strings.model}</legend>
          {options.map(({ id, name }) => (
            <label key={id} className="tile option d-flex align-items-center gap-3 p-3">
              <input type="radio" name="model" className="form-check-input m-0 flex-shrink-0" checked={model === id} onChange={() => select(id)} />
              <span className="text-break">
                <span className="d-block fw-black">{name}</span>
                {id && <small className="d-block text-secondary">{id}</small>}
              </span>
            </label>
          ))}
        </fieldset>
      )}
    </div>
  );
}
