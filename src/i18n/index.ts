// Site language. English strings are the keys; German lives in de.ts.
// The app is remounted when the language changes, so tr() can be called anywhere during render.
import { useSyncExternalStore } from 'react';
import de from './de';

export type Lang = 'en' | 'de';
const KEY = 'sustainit.lang';

function initial(): Lang {
  const asked = new URLSearchParams(window.location.search).get('lang');
  if (asked === 'de' || asked === 'en') return asked;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'de' || saved === 'en') return saved;
  } catch { /* private mode */ }
  return navigator.language?.toLowerCase().startsWith('de') ? 'de' : 'en';
}

let lang: Lang = initial();
const listeners = new Set<() => void>();

export const getLang = (): Lang => lang;
export const locale = () => (lang === 'de' ? 'de-DE' : 'en-US');

export function setLang(next: Lang) {
  if (next === lang) return;
  lang = next;
  try { localStorage.setItem(KEY, next); } catch { /* the choice lasts for this visit */ }
  // a ?lang= in the address would win over the choice on reload
  const url = new URL(window.location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.delete('lang');
    window.history.replaceState(window.history.state, '', url);
  }
  listeners.forEach((l) => l());
}

export function useLang(): Lang {
  return useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, getLang);
}

/** Translate an English string; {name} placeholders are filled from vars. */
export function tr(text: string, vars?: Record<string, string | number>): string {
  let out = lang === 'de' ? de[text] ?? text : text;
  if (vars) for (const [k, v] of Object.entries(vars)) out = out.split(`{${k}}`).join(String(v));
  return out;
}

/** A number with fixed decimals in the reader's format. */
export const num = (n: number, digits = 0) =>
  n.toLocaleString(locale(), { minimumFractionDigits: digits, maximumFractionDigits: digits });
