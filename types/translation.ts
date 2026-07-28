// types/translation.ts
export type Language = 'fr' | 'en' | 'es' | 'de' | 'it' | 'pt';

export const SUPPORTED_LANGUAGES: Language[] = ['fr', 'en', 'es', 'de', 'it', 'pt'];
export const DEFAULT_LANGUAGE: Language = 'fr';

export const LANGUAGE_LABELS: Record<Language, string> = {
  fr: 'Français',
  en: 'English',
  es: 'Español',
  de: 'Deutsch',
  it: 'Italiano',
  pt: 'Português',
};