export const settings = {
  apiUrl: (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, ''),
  historyLimit: 30,
  sync: { intervalMs: 250, edgeSeconds: 0.5 },
  historyKey: 'fone.history',
  modelKey: 'fone.model',
  speech: { lang: 'en-US', rate: 1, slowRate: 0.6 },
};
