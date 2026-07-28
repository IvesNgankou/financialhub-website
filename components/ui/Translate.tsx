'use client';

import { useTranslation } from '@/components/providers/TranslationProvider';
import { useEffect, useState, type JSX } from 'react';

interface TranslateProps {
  children: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
}

export function Translate({ children, as: Component = 'span', className }: TranslateProps) {
  const { language, translateSync } = useTranslation();
  const [translated, setTranslated] = useState(children);
  const [isTranslating, setIsTranslating] = useState(false);

  useEffect(() => {
    if (language === 'fr') {
      setTranslated(children);
      return;
    }

    const cacheKey = `${children}_${language}`;
    // Vérifier le cache localStorage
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

    // Si pas en cache, lancer la traduction
    setIsTranslating(true);
    fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: children, targetLang: language }),
    })
      .then(res => res.json())
      .then(data => {
        const result = data.translated || children;
        setTranslated(result);
        // Mettre en cache
        try {
          const stored = localStorage.getItem('financialhub-translations') || '{}';
          const parsed = JSON.parse(stored);
          parsed[cacheKey] = result;
          localStorage.setItem('financialhub-translations', JSON.stringify(parsed));
        } catch (e) {}
      })
      .catch(() => {
        setTranslated(children);
      })
      .finally(() => {
        setIsTranslating(false);
      });
  }, [children, language]);

  // Pendant la traduction, afficher le texte original
  return <Component className={className}>{isTranslating ? children : translated}</Component>;
}