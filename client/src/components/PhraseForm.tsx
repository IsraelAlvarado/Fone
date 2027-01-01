import { useEffect, useState, type FormEvent } from 'react';
import { getConfig } from '../lib/api.ts';
import { strings } from '../lib/strings.ts';

interface Props {
  onSubmit: (text: string) => void;
  initialText: string;
}

export function PhraseForm({ onSubmit, initialText }: Props) {
  const [text, setText] = useState(initialText);
  const [maxLength, setMaxLength] = useState<number>();

  useEffect(() => {
    getConfig().then((config) => setMaxLength(config.maxTextLength)).catch(() => undefined);
  }, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (text.trim()) onSubmit(text.trim());
  };

  return (
    <form onSubmit={submit} className="d-grid gap-3">
      <label htmlFor="phrase" className="h3 fw-black mb-0">
        {strings.prompt}
      </label>
      <textarea
        id="phrase"
        className="form-control tile fs-5"
        rows={4}
        lang="en"
        maxLength={maxLength}
        placeholder={strings.placeholder}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      {maxLength && <small className="text-secondary text-end">{`${text.length}/${maxLength}`}</small>}
      <div className="d-flex flex-wrap gap-2">
        {strings.examples.map((example) => (
          <button key={example} type="button" lang="en" className="btn btn-chunky btn-outline" onClick={() => setText(example)}>
            {example}
          </button>
        ))}
      </div>
      <button type="submit" className="btn btn-chunky btn-brand btn-lg" disabled={!text.trim()}>
        {strings.analyze}
      </button>
    </form>
  );
}
