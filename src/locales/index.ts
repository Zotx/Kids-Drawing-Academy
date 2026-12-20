import type { Language, LocalizedText } from '../types';
import { en, type TranslationDictionary } from './en';
import { hi } from './hi';

export type { TranslationDictionary };

export const translations: Record<Language, TranslationDictionary> = {
  en,
  hi,
};

export function getTranslations(language: Language): TranslationDictionary {
  return translations[language] ?? translations.en;
}

export function pickLocalized(text: LocalizedText, language: Language): string {
  return text[language] ?? text.en;
}
