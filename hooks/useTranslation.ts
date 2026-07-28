'use client';

import { useTranslation } from '@/components/providers/TranslationProvider';
import { useState, useEffect } from 'react';

export function useTranslate() {
  const { translate, translateSync, language } = useTranslation();

  // Hook pour traduire un texte dans un composant
  const useTranslatedText = (text: string) => {
    const [translated, setTranslated] = useState(text);

    useEffect(() => {
      if (language === 'fr') {
        setTranslated(text);
        return;
      }

      const cacheKey = `${text}_${language}`;
      // Vérifier le cache local
      try {
        const stored = localStorage.getItem('financialhub-translations');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed[cacheKey]) {
            setTranslated(parsed[cacheKey]);
            return;
          }
        }
      } catch (e) {}

      translate(text).then(result => {
        setTranslated(result);
      });
    }, [text, language, translate]);

    return translated;
  };

  return { translate, translateSync, language, useTranslatedText };
}