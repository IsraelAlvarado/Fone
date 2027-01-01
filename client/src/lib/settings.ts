export const settings = {
  apiUrl: (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, ''),
  dailyGoal: 5,
  historyLimit: 30,
  historyKey: 'fone.history',
  modelKey: 'fone.model',
  speech: { lang: 'en-US', rate: 1, slowRate: 0.6 },
};
