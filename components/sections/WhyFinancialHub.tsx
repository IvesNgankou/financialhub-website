'use client'

import { motion } from 'framer-motion'
import { CheckCircle, XCircle } from 'lucide-react'

export function WhyFinancialHub() {
  return (
    <section className="px-4 py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Pourquoi choisir <span className="gradient-text">FinancialHub</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            La solution de gestion financière qui fait la différence
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-red-500">Avant</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900/20 dark:bg-red-900/10">
                <XCircle className="h-5 w-5 text-red-500" />
                <span>Processus manuels et tableaux Excel</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900/20 dark:bg-red-900/10">
                <XCircle className="h-5 w-5 text-red-500" />
                <span>Validation en semaines</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900/20 dark:bg-red-900/10">
                <XCircle className="h-5 w-5 text-red-500" />
                <span>Reçus perdus ou égarés</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-[#00D4AA]">Après</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900/20 dark:bg-green-900/10">
                <CheckCircle className="h-5 w-5 text-[#00D4AA]" />
                <span>Interface centralisée et automatisée</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900/20 dark:bg-green-900/10">
                <CheckCircle className="h-5 w-5 text-[#00D4AA]" />
                <span>Validation en temps réel</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900/20 dark:bg-green-900/10">
                <CheckCircle className="h-5 w-5 text-[#00D4AA]" />
                <span>Reçus PDF générés automatiquement</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}'use client';

import { useState } from 'react';
import { useTranslation } from '@/components/providers/TranslationProvider';
import { Globe } from 'lucide-react';
import { SUPPORTED_LANGUAGES, LANGUAGE_LABELS } from '@/types/translation';

export function LanguageSelector() {
  const { language, setLanguage } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(!isOpen);
  const select = (lang: typeof SUPPORTED_LANGUAGES[number]) => {
    setLanguage(lang);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={toggle}
        className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        aria-label="Changer de langue"
      >
        <Globe className="h-5 w-5 text-gray-600 dark:text-gray-300" />
        <span className="text-sm font-medium text-gray-700 dark:text-gray-200 uppercase">
          {language}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
          {SUPPORTED_LANGUAGES.map((code) => (
            <button
              key={code}
              onClick={() => select(code)}
              className={`w-full text-left px-4 py-2 text-sm transition ${
                language === code
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200'
              }`}
            >
              {LANGUAGE_LABELS[code]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}