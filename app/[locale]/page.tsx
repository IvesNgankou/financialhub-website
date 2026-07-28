'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { ArrowRight, Star, Download, Zap, Shield, Users, FileText, Camera, PieChart, FileBarChart2 } from 'lucide-react'

const APP_LOGIN_URL = process.env.NEXT_PUBLIC_APP_LOGIN_URL || 'https://app.financialhub.com/login'

const TRUST_BADGES = [
  { key: 'badge_realtime', Icon: Zap, detailKey: 'badge_realtime_detail' },
  { key: 'badge_secure', Icon: Shield, detailKey: 'badge_secure_detail' },
  { key: 'badge_multi', Icon: Users, detailKey: 'badge_multi_detail' },
  { key: 'badge_pdf', Icon: FileText, detailKey: 'badge_pdf_detail' },
]

const FINTECH_LOGOS = [
  'MTN Mobile Money',
  'Orange Money',
  'Afriland First Bank',
  'Pay Sika',
  'Express Union',
  'UBA Cameroun',
  'Ecobank',
]

export default function HomePage() {
  const t = useTranslations('home')
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null)

  return (
    <>
      {/* ============================================
          HERO SECTION - Dashboard agrandi
          ============================================ */}
      <section className="relative overflow-hidden px-4 pt-8 pb-8 md:pt-12 md:pb-10">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-radial from-[#3D6485]/15 to-transparent opacity-50 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-gradient-radial from-[#2A4E6D]/15 to-transparent opacity-50 blur-3xl" />
        </div>

        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Colonne gauche - Texte (inchangé) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <Badge className="border-[#3D6485]/20 bg-[#3D6485]/10 text-[#3D6485] hover:bg-[#3D6485]/20 transition-colors">
                {t('badge')}
              </Badge>

              <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                {t('hero_title_1')}{' '}
                <span className="text-[#3D6485]">{t('hero_title_2')}</span>
              </h1>

              <p className="text-lg text-[#6B7280] dark:text-[#CBD5E1] md:text-xl max-w-xl">
                {t('hero_subtitle')}
              </p>

              <div className="flex flex-col gap-4 sm:flex-row pt-2">
                <a href="/auth-choice" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="w-full sm:w-auto bg-[#3D6485] text-white hover:bg-[#335776] shadow-soft hover:shadow-medium transition-all">
                    {t('cta_start')}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
                <Link href="/demo">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-[#3D6485] text-[#3D6485] hover:bg-[#3D6485] hover:text-white transition-all">
                    {t('cta_demo')}
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-8 pt-4">
                <div>
                  <p className="text-2xl font-bold text-[#3D6485]">{t('stat1_value')}</p>
                  <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1]">{t('stat1_label')}</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#3D6485]">{t('stat2_value')}</p>
                  <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1]">{t('stat2_label')}</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#3D6485]">{t('stat3_value')}</p>
                  <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1]">{t('stat3_label')}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {TRUST_BADGES.map(({ key, Icon, detailKey }) => (
                  <div key={key} className="relative">
                    <motion.div
                      onHoverStart={() => setHoveredBadge(key)}
                      onHoverEnd={() => setHoveredBadge(null)}
                      whileHover={{ y: -4, scale: 1.06 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      className="cursor-default"
                    >
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1.5 text-xs px-3 py-1.5 border border-transparent hover:border-[#3D6485]/40 hover:bg-[#3D6485]/10 hover:shadow-[0_0_0_4px_rgba(61,100,133,0.08)] transition-all"
                      >
                        <motion.span
                          animate={hoveredBadge === key ? { rotate: [0, -12, 12, 0] } : { rotate: 0 }}
                          transition={{ duration: 0.4 }}
                        >
                          <Icon className="h-3 w-3 text-[#3D6485]" />
                        </motion.span>
                        {t(key)}
                      </Badge>
                    </motion.div>
                    <AnimatePresence>
                      {hoveredBadge === key && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-1/2 top-full z-20 mt-2 w-56 -translate-x-1/2 rounded-xl border border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#162233] px-3 py-2 text-center text-xs text-[#6B7280] dark:text-[#CBD5E1] shadow-medium"
                        >
                          {t(detailKey)}
                          <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-l border-t border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#162233]" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ✅ Colonne droite - Dashboard AGRANDI */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex justify-center"
            >
              <div className="absolute -inset-9 rounded-3xl bg-gradient-to-r from-[#3D6485] via-[#2A4E6D] to-[#274C6A] opacity-10 blur-3xl" />
              <div className="relative rounded-2xl bg-white dark:bg-[#162233] border border-[#D6DEE7] dark:border-[#334155] p-1.5 shadow-hard overflow-hidden w-full max-w-7xl">
                <Image
                  src="/images/dashboard-preview.png"
                  alt="Aperçu du dashboard FinancialHub"
                  width={1920}
                  height={1080}
                  className="w-full h-auto rounded-xl"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 80vw"
                />
              </div>
            </motion.div>
          </div>

          {/* Logos partenaires - fintech camerounaise, défilement infini */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <p className="mb-5 text-center text-xs font-medium uppercase tracking-widest text-[#6B7280] dark:text-[#CBD5E1]">
              {t('trusted_by')}
            </p>
            <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <div className="flex w-max animate-marquee gap-10 py-2">
                {[...FINTECH_LOGOS, ...FINTECH_LOGOS].map((name, i) => (
                  <span
                    key={`${name}-${i}`}
                    className="shrink-0 rounded-full border border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#162233] px-5 py-2 text-sm font-semibold text-[#6B7280] dark:text-[#CBD5E1] opacity-70 grayscale transition-all duration-300 hover:scale-105 hover:opacity-100 hover:grayscale-0 hover:text-[#3D6485] hover:border-[#3D6485]/40 hover:shadow-soft"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          SECTION FONCTIONNALITÉS - Style Bookipi
          ============================================ */}
      <section className="px-4 py-16 md:py-24 bg-[#F8FAFC] dark:bg-[#162233]">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold md:text-4xl">
              {t('features_title_1')}<br />
              {t('features_title_2')}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Carte 1 - Suivi mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-[#0F172A] rounded-2xl border border-[#D6DEE7] dark:border-[#334155] p-6 shadow-soft hover:shadow-medium transition-all"
            >
              <div className="flex justify-center mb-4">
                <div className="w-32 h-32">
                  <div className="flex justify-center mb-6">
  <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#6D5DF6] to-[#8B5CF6] shadow-lg shadow-[#6D5DF6]/30">
    <div className="absolute inset-0 rounded-3xl bg-white/10" />
    <Camera className="h-11 w-11 text-white relative z-10" strokeWidth={1.75} />
    <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-white flex items-center justify-center shadow-md">
      <span className="h-2 w-2 rounded-full bg-[#6D5DF6]" />
    </span>
  </div>
</div>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">{t('card1_title')}</h3>
              <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1] text-center">
                {t('card1_desc')}
              </p>
            </motion.div>

            {/* Carte 2 - Visualisation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-[#0F172A] rounded-2xl border border-[#D6DEE7] dark:border-[#334155] p-6 shadow-soft hover:shadow-medium transition-all"
            >
              <div className="flex justify-center mb-4">
                <div className="w-32 h-32">
                  <div className="flex justify-center mb-6">
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#00D4AA] to-[#0EA5E9] shadow-lg shadow-[#00D4AA]/30">
                    <div className="absolute inset-0 rounded-3xl bg-white/10" />
                    <PieChart className="h-11 w-11 text-white relative z-10" strokeWidth={1.75} />
                    <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-white flex items-center justify-center shadow-md">
                      <span className="h-2 w-2 rounded-full bg-[#00D4AA]" />
                    </span>
                  </div>
                </div>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">{t('card2_title')}</h3>
              <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1] text-center">
                {t('card2_desc')}
              </p>
            </motion.div>

            {/* Carte 3 - Rapports */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-[#0F172A] rounded-2xl border border-[#D6DEE7] dark:border-[#334155] p-6 shadow-soft hover:shadow-medium transition-all"
            >
              <div className="flex justify-center mb-6">
  <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#3D6485] to-[#2A4E6D] shadow-lg shadow-[#3D6485]/30">
    <div className="absolute inset-0 rounded-3xl bg-white/10" />
    <FileBarChart2 className="h-11 w-11 text-white relative z-10" strokeWidth={1.75} />
    <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-white flex items-center justify-center shadow-md">
      <span className="h-2 w-2 rounded-full bg-[#3D6485]" />
    </span>
  </div>
</div>
              <h3 className="text-xl font-semibold text-center mb-2">{t('card3_title')}</h3>
              <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1] text-center">
                {t('card3_desc')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION BUDGET - Style Bookipi
          ============================================ */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold md:text-4xl mb-4">
                {t('budget_title_1')}<br />
                <span className="text-[#3D6485]">{t('budget_title_2')}</span>
              </h2>
              <ul className="space-y-4 text-[#6B7280] dark:text-[#CBD5E1]">
                <li className="flex items-start gap-3">
                  <span className="text-[#16C784] text-xl">✓</span>
                  <span>{t('budget_li1')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#16C784] text-xl">✓</span>
                  <span>{t('budget_li2')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#16C784] text-xl">✓</span>
                  <span>{t('budget_li3')}</span>
                </li>
              </ul>
              <Button className="mt-6 bg-[#3D6485] text-white hover:bg-[#335776] shadow-soft">
                {t('budget_cta')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="bg-white dark:bg-[#162233] rounded-2xl border border-[#D6DEE7] dark:border-[#334155] p-6 shadow-soft w-full max-w-md">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">{t('budget_card_title')}</h3>
                  <Badge className="bg-[#3D6485]/10 text-[#3D6485]">{t('budget_card_badge')}</Badge>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{t('budget_marketing')}</span>
                      <span>25 500 FCFA / 50 000 FCFA</span>
                    </div>
                    <div className="h-2 bg-[#D6DEE7] dark:bg-[#334155] rounded-full overflow-hidden">
                      <div className="h-full bg-[#3D6485] rounded-full" style={{ width: '50%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{t('budget_communication')}</span>
                      <span>12 200 FCFA / 30 000 FCFA</span>
                    </div>
                    <div className="h-2 bg-[#D6DEE7] dark:bg-[#334155] rounded-full overflow-hidden">
                      <div className="h-full bg-[#2A4E6D] rounded-full" style={{ width: '40%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{t('budget_hr')}</span>
                      <span>15 800 FCFA / 20 000 FCFA</span>
                    </div>
                    <div className="h-2 bg-[#D6DEE7] dark:bg-[#334155] rounded-full overflow-hidden">
                      <div className="h-full bg-[#16C784] rounded-full" style={{ width: '90%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION ORGANISATION - Style Bookipi
          ============================================ */}
      <section className="px-4 py-16 md:py-24 bg-[#F8FAFC] dark:bg-[#162233]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-[#D6DEE7] dark:border-[#334155] p-6 shadow-soft">
                <h3 className="font-semibold mb-4">{t('organize_card_title')}</h3>
                <ul className="space-y-3 text-[#6B7280] dark:text-[#CBD5E1]">
                  <li className="flex items-start gap-3">
                  <span className="text-[#16C784] text-xl">✓</span>
                    <span>{t('organize_li1')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                  <span className="text-[#16C784] text-xl">✓</span>
                    <span>{t('organize_li2')}</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-3xl font-bold md:text-4xl mb-4">
                {t('organize_title_1')}{' '}
                <span className="text-[#3D6485]">{t('organize_title_2')}</span>
              </h2>
              <p className="text-[#6B7280] dark:text-[#CBD5E1] mb-4">
                {t('organize_desc')}
              </p>
              <Button className="bg-[#3D6485] text-white hover:bg-[#335776] shadow-soft">
                {t('organize_cta')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          CTA FINAL - Style Bookipi
          ============================================ */}
      <section className="relative overflow-hidden px-4 py-20 md:py-28">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-radial from-[#3D6485]/15 to-transparent opacity-50 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-gradient-radial from-[#2A4E6D]/15 to-transparent opacity-50 blur-3xl" />
        </div>

        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl mb-4">
              {t('final_title')}
            </h2>
            <p className="text-lg text-[#6B7280] dark:text-[#CBD5E1] max-w-2xl mx-auto">
              {t('final_desc')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Button size="lg" className="bg-[#3D6485] text-white hover:bg-[#335776] shadow-soft hover:shadow-medium transition-all">
                {t('final_appstore')}
                <Download className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-[#3D6485] text-[#3D6485] hover:bg-[#3D6485] hover:text-white transition-all">
                {t('final_googleplay')}
                <Download className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* Badges de notes (avec étoiles) inchangés */}
            <div className="flex flex-wrap justify-center gap-8 mt-8">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-[#3D6485]">4.7</span>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-[#6B7280] dark:text-[#CBD5E1]">{t('final_rating_appstore')}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-[#3D6485]">4.9</span>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-[#6B7280] dark:text-[#CBD5E1]">{t('final_rating_googleplay')}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}