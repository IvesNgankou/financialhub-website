'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from 'react';
import { Language, SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from '@/types/translation';

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  translate: (text: string) => Promise<string>;
  translateSync: (text: string) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const clientCache = new Map<string, string>();

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);
  const translateQueue = useRef<Set<string>>(new Set());

  useEffect(() => {
    const stored = localStorage.getItem('financialhub-language') as Language | null;
    if (stored && SUPPORTED_LANGUAGES.includes(stored)) {
      setLanguageState(stored);
    } else {
      const browserLang = navigator.language.split('-')[0] as Language;
      if (SUPPORTED_LANGUAGES.includes(browserLang)) {
        setLanguageState(browserLang);
      }
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('financialhub-language', lang);
  }, []);

  const translate = useCallback(async (text: string): Promise<string> => {
    if (!text) return text;
    if (language === 'fr') return text;

    const cacheKey = `${text}_${language}`;
    if (clientCache.has(cacheKey)) {
      return clientCache.get(cacheKey)!;
    }

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, targetLang: language }),
      });

      if (!response.ok) {
        throw new Error('Translation API error');
      }

      const data = await response.json();
      const translated = data.translated || text;
      clientCache.set(cacheKey, translated);
      return translated;
    } catch (error) {
      console.error('Translation error:', error);
      return text;
    }
  }, [language]);

  const translateSync = useCallback((text: string): string => {
    if (!text) return text;
    if (language === 'fr') return text;

    const cacheKey = `${text}_${language}`;
    if (clientCache.has(cacheKey)) {
      return clientCache.get(cacheKey)!;
    }

    if (!translateQueue.current.has(cacheKey)) {
      translateQueue.current.add(cacheKey);
      translate(text).then(() => {
        translateQueue.current.delete(cacheKey);
      });
    }

    return text;
  }, [language, translate]);

  return (
    <TranslationContext.Provider value={{ language, setLanguage, translate, translateSync }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
}