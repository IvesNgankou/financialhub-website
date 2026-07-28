'use client'

import { createContext, useContext, useState, useEffect, useCallback } from 'react'

type Language = 'fr' | 'en'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr')
  const [translations, setTranslations] = useState<Record<string, any>>({})

  const loadTranslations = useCallback(async (lang: Language) => {
    try {
      const response = await fetch(`/locales/${lang}.json`)
      const data = await response.json()
      setTranslations(data)
    } catch (error) {
      console.error('Failed to load translations:', error)
    }
  }, [])

  useEffect(() => {
    const stored = localStorage.getItem('language') as Language | null
    const initialLang = stored && (stored === 'fr' || stored === 'en') ? stored : 'fr'
    setLanguage(initialLang)
    loadTranslations(initialLang)
  }, [loadTranslations])

  const setLang = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem('language', lang)
    loadTranslations(lang)
  }

  const t = (key: string): string => {
    const keys = key.split('.')
    let value: any = translations
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        return key // fallback
      }
    }
    return typeof value === 'string' ? value : key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}