import { create } from 'zustand';
import { LanguageCode } from '../types';
import { TRANSLATIONS } from '../i18n/config';

interface LanguageState {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
}

export const useLanguageStore = create<LanguageState>((set, get) => ({
  language: 'en',
  setLanguage: (language) => set({ language }),
  t: (key: string) => {
    const lang = get().language;
    const langDict = TRANSLATIONS[lang] || TRANSLATIONS['en'];
    return langDict[key] || TRANSLATIONS['en'][key] || key;
  },
}));
