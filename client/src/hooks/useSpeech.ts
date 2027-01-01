import { useEffect } from 'react';
import { settings } from '../lib/settings.ts';

const supported = 'speechSynthesis' in window;

export function useSpeech() {
  useEffect(() => () => {
    if (supported) speechSynthesis.cancel();
  }, []);

  const speak = (text: string, rate: number) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = settings.speech.lang;
    utterance.voice = speechSynthesis.getVoices().find((voice) => voice.lang === settings.speech.lang) ?? null;
    utterance.rate = rate;
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  };

  return { supported, speak };
}
