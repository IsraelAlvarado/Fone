import { useEffect, useState, type FormEvent } from 'react';
import type { PublicConfig } from '../../../shared/analysis.ts';
import { Results } from '../components/Results.tsx';
import { Loading } from '../components/Loading.tsx';
import { useAnalysis } from '../hooks/useAnalysis.ts';
import { useModel } from '../hooks/useModel.ts';
import { analyzeFile, analyzeLink, getConfig } from '../lib/api.ts';
import { strings } from '../lib/strings.ts';

export function Songs() {
  const request = useAnalysis();
  const { model } = useModel();
  const [config, setConfig] = useState<PublicConfig>();
  const [link, setLink] = useState('');
  const [file, setFile] = useState<File>();
  const [fileUrl, setFileUrl] = useState<string>();

  useEffect(() => {
    getConfig().then(setConfig).catch(() => undefined);
  }, []);

  useEffect(() => () => {
    if (fileUrl) URL.revokeObjectURL(fileUrl);
  }, [fileUrl]);

  const tooLarge = Boolean(file && config && file.size > config.maxAudioMb * 1024 * 1024);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const selected = model || undefined;
    if (file) {
      const url = URL.createObjectURL(file);
      setFileUrl(url);
      request.start(file.name, () => analyzeFile(file, selected), url);
    } else {
      request.start(link, () => analyzeLink(link, selected));
    }
  };

  const close = () => {
    request.close();
    setFile(undefined);
    setLink('');
  };

  if (request.loading) return <Loading />;
  if (request.analysis) return <Results analysis={request.analysis} onClose={close} />;

  return (
    <form onSubmit={submit} className="d-grid gap-3">
      <h1 className="h3 fw-black mb-0">{strings.songPrompt}</h1>
      {request.error && <div className="alert alert-danger mb-0" role="alert">{request.error}</div>}
      <div>
        <label htmlFor="link" className="tile-label">{strings.songLink}</label>
        <input id="link" type="url" className="form-control form-control-lg tile" placeholder="https://" value={link} disabled={Boolean(file)} onChange={(event) => setLink(event.target.value)} />
      </div>
      <div>
        <label htmlFor="file" className="tile-label">{strings.songFile}</label>
        <input id="file" type="file" className="form-control form-control-lg tile" accept={config && [...config.audioExtensions, 'audio/mpeg'].join(',')} onChange={(event) => setFile(event.target.files?.[0])} />
        {config && <small className={tooLarge ? 'text-danger' : 'text-secondary'}>{strings.fileLimit(config.maxAudioMb)}</small>}
      </div>
      <button type="submit" className="btn btn-chunky btn-brand btn-lg" disabled={tooLarge || (!file && !link)}>
        {strings.analyze}
      </button>
    </form>
  );
}
