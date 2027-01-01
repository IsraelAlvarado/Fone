import { useState } from 'react';
import { settings } from '../lib/settings.ts';

const read = () => {
  try {
    return localStorage.getItem(settings.modelKey) ?? '';
  } catch {
    return '';
  }
};

export function useModel() {
  const [model, setModel] = useState(read);

  const select = (next: string) => {
    setModel(next);
    try {
      localStorage.setItem(settings.modelKey, next);
    } catch {
      return;
    }
  };

  return { model, select };
}
