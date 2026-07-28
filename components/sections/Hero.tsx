'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Zap, Shield, Users, FileText } from 'lucide-react'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden px-4 pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-radial from-[#3D6485]/15 to-transparent opacity-50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-gradient-radial from-[#2A4E6D]/15 to-transparent opacity-50 blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Colonne gauche */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <Badge className="border-[#3D6485]/20 bg-[#3D6485]/10 text-[#3D6485] hover:bg-[#3D6485]/20 transition-colors">
              {t('hero.badge')}
            </Badge>

            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              {t('hero.title')}
            </h1>

            <p className="text-lg text-[#6B7280] dark:text-[#CBD5E1] md:text-xl max-w-xl">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col gap-4 sm:flex-row pt-2">
              <Button size="lg" className="bg-[#3D6485] text-white hover:bg-[#335776] shadow-soft hover:shadow-medium transition-all">
                {t('hero.cta1')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-[#3D6485] text-[#3D6485] hover:bg-[#3D6485] hover:text-white transition-all">
                {t('hero.cta2')}
              </Button>
            </div>

            {/* ✅ Statistiques SANS étoiles - avec cadres arrondis */}
<div className="flex flex-wrap items-center gap-4 pt-4">
  <div className="flex-1 min-w-[80px] bg-white dark:bg-[#162233] border border-[#D6DEE7] dark:border-[#334155] rounded-xl px-4 py-3 text-center shadow-soft">
    <p className="text-2xl font-bold text-[#3D6485]">12k+</p>
    <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1]">{t('hero.stats')}</p>
  </div>
  <div className="flex-1 min-w-[80px] bg-white dark:bg-[#162233] border border-[#D6DEE7] dark:border-[#334155] rounded-xl px-4 py-3 text-center shadow-soft">
    <p className="text-2xl font-bold text-[#3D6485]">4.9</p>
    <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1]">{t('hero.rating')}</p>
  </div>
  <div className="flex-1 min-w-[80px] bg-white dark:bg-[#162233] border border-[#D6DEE7] dark:border-[#334155] rounded-xl px-4 py-3 text-center shadow-soft">
    <p className="text-2xl font-bold text-[#3D6485]">2 h</p>
    <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1]">{t('hero.time_saved')}</p>
  </div>
</div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Badge variant="secondary" className="flex items-center gap-1 text-xs">
                <Zap className="h-3 w-3 text-[#3D6485]" /> Temps réel
              </Badge>
              <Badge variant="secondary" className="flex items-center gap-1 text-xs">
                <Shield className="h-3 w-3 text-[#3D6485]" /> 100écurisé
              </Badge>
              <Badge variant="secondary" className="flex items-center gap-1 text-xs">
                <Users className="h-3 w-3 text-[#3D6485]" /> Multi-entreprises
              </Badge>
              <Badge variant="secondary" className="flex items-center gap-1 text-xs">
                <FileText className="h-3 w-3 text-[#3D6485]" /> PDF automatique
              </Badge>
            </div>
          </motion.div>

          {/* Colonne droite - Image du dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#3D6485] via-[#2A4E6D] to-[#274C6A] opacity-10 blur-2xl" />
            <div className="relative rounded-2xl bg-white dark:bg-[#162233] border border-[#D6DEE7] dark:border-[#334155] p-2 shadow-hard overflow-hidden w-full max-w-2xl">
              <Image
                src="/images/dashboard-preview.png"
                alt="Aperçu du dashboard FinancialHub"
                width={1200}
                height={675}
                className="w-full h-auto rounded-xl"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </motion.div>
        </div>

        {/* Logos partenaires */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 opacity-50 grayscale transition-all hover:opacity-100 hover:grayscale-0"
        >
          <span className="text-sm font-semibold text-[#6B7280] dark:text-[#CBD5E1]">LIAN</span>
          <span className="text-sm font-semibold text-[#6B7280] dark:text-[#CBD5E1]">Yahoo! Finance</span>
          <span className="text-sm font-semibold text-[#6B7280] dark:text-[#CBD5E1]">Digital Journal</span>
          <span className="text-sm font-semibold text-[#6B7280] dark:text-[#CBD5E1]">FST Company</span>
        </motion.div>
      </div>
    </section>
  )
}