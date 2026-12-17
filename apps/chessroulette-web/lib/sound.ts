'use client';

// Jedno mesto za zvukove na tabli (potez, greska, korak lekcije, sat).
// Svaki zvuk se pravi preko createSound, pa Mute dugme u headeru utisava
// sve odjednom. Izbor se pamti u localStorage, za ovaj browser.
//
// Zasto Mute, a ne samo jacina: iOS pusta HTML audio i kad je telefon na
// silent, pa korisnik nema drugi nacin da utisa tablu.

const STORAGE_KEY = 'outpost.soundMuted';

const sounds = new Set<HTMLAudioElement>();
const listeners = new Set<(muted: boolean) => void>();

const readStored = (): boolean => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
};

let muted: boolean | null = null;

export const isSoundMuted = (): boolean => {
  if (typeof window === 'undefined') return false;
  if (muted === null) muted = readStored();
  return muted;
};

export const setSoundMuted = (next: boolean) => {
  muted = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
  } catch {
    // Privatni rezim ili blokiran storage: vazi samo do zatvaranja strane.
  }
  sounds.forEach((a) => {
    a.muted = next;
  });
  listeners.forEach((fn) => fn(next));
};

export const onSoundMutedChange = (fn: (muted: boolean) => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};

/** Zamena za `new Audio(src)`: isti element, ali slusa Mute. */
export const createSound = (src: string, volume?: number): HTMLAudioElement => {
  const audio = new Audio(src);
  if (volume !== undefined) audio.volume = volume;
  audio.muted = isSoundMuted();
  sounds.add(audio);
  return audio;
};
