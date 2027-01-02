import { useCallback, useEffect, useRef } from 'react';
import { settings } from '../lib/settings.ts';

export type VoiceKind = keyof typeof settings.speech.voices;

const supported = 'speechSynthesis' in window;

const findVoice = (languages: readonly string[]) => {
  const voices = speechSynthesis.getVoices();
  return languages
    .map((language) => voices.find((voice) => voice.lang.replace('_', '-') === language))
    .find(Boolean);
};

export function useSpeech() {
  const current = useRef<SpeechSynthesisUtterance | null>(null);

  const stop = useCallback(() => {
    current.current = null;
    if (supported) speechSynthesis.cancel();
  }, []);

  useEffect(() => stop, [stop]);

  const speak = (text: string, kind: VoiceKind, rate = settings.speech.rate, onEnd?: () => void) => {
    stop();
    const languages = settings.speech.voices[kind];
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = findVoice(languages);
    utterance.lang = voice?.lang ?? languages[0];
    utterance.voice = voice ?? null;
    utterance.rate = rate;
    utterance.onend = () => {
      if (current.current === utterance) onEnd?.();
    };
    current.current = utterance;
    speechSynthesis.speak(utterance);
  };

  return { supported, speak, stop };
}
