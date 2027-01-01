import { useState } from 'react';
import type { Analysis } from '../../../shared/analysis.ts';
import { settings } from '../lib/settings.ts';

export interface HistoryEntry {
  text: string;
  date: string;
  analysis: Analysis;
}

const read = (): HistoryEntry[] => {
  try {
    return JSON.parse(localStorage.getItem(settings.historyKey) ?? '[]');
  } catch {
    return [];
  }
};

const write = (entries: HistoryEntry[]) => {
  try {
    localStorage.setItem(settings.historyKey, JSON.stringify(entries));
  } catch {
    return;
  }
};

export function useHistory() {
  const [entries, setEntries] = useState(read);

  const save = (next: HistoryEntry[]) => {
    write(next);
    setEntries(next);
  };

  const today = new Date().toDateString();

  return {
    entries,
    todayCount: entries.filter((entry) => new Date(entry.date).toDateString() === today).length,
    add: (text: string, analysis: Analysis) =>
      save([{ text, analysis, date: new Date().toISOString() }, ...read()].slice(0, settings.historyLimit)),
    clear: () => save([]),
  };
}
