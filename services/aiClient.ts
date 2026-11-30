import { GoogleGenAI } from "@google/genai";

// The Gemini key is entered by each user in Settings and kept only on their device.
// It is never baked into the published web page or APK.
export const API_KEY_STORAGE = 'bbliotek_gemini_key';
export const NEED_KEY_EVENT = 'bbliotek:need-key';

export const getApiKey = (): string => {
  try {
    const stored = localStorage.getItem(API_KEY_STORAGE);
    if (stored && stored.trim()) return stored.trim();
  } catch { /* storage unavailable */ }
  // Local development only: `npm run dev` with GEMINI_API_KEY in .env.local
  return (import.meta as any).env?.DEV ? (process.env.API_KEY || '') : '';
};

export const setApiKey = (key: string) => {
  try {
    if (key.trim()) localStorage.setItem(API_KEY_STORAGE, key.trim());
    else localStorage.removeItem(API_KEY_STORAGE);
  } catch { /* ignore */ }
};

export const hasApiKey = () => !!getApiKey();

let lastWarn = 0;
export const getAI = () => {
  const apiKey = getApiKey();
  if (!apiKey && Date.now() - lastWarn > 4000) {
    lastWarn = Date.now();
    window.dispatchEvent(new CustomEvent(NEED_KEY_EVENT));
  }
  return new GoogleGenAI({ apiKey: apiKey || 'missing-key' });
};
