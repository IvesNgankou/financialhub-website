'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { LogoIcon } from '@/components/ui/LogoIcon';
import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Building2,
  Mail,
  KeyRound,
  Copy,
  Check,
  ArrowLeft,
  ArrowRight
} from 'lucide-react'

const APP_LOGIN_URL = process.env.NEXT_PUBLIC_APP_LOGIN_URL || 'https://app.financialhub.com/login'

const DEMO_CREDENTIALS = {
  companyCode: 'ENSPY_YDE',
  email: 'employe@financialhub.com',
  password: 'employe123',
}

export default function DemoPage() {
  const t = useTranslations('demo')
  const [copiedField, setCopiedField] = useState<string | null>(null)

  const handleCopy = (field: string, value: string) => {
    navigator.clipboard.writeText(value)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 1500)
  }

  const rows = [
    { key: 'companyCode', Icon: Building2, label: t('company_code_label'), value: DEMO_CREDENTIALS.companyCode },
    { key: 'email', Icon: Mail, label: t('email_label'), value: DEMO_CREDENTIALS.email },
    { key: 'password', Icon: KeyRound, label: t('password_label'), value: DEMO_CREDENTIALS.password },
  ]

  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden px-4 py-16">
      {/* Effets de fond, cohérents avec la home */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-radial from-[#3D6485]/20 to-transparent opacity-60 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-gradient-radial from-[#2A4E6D]/20 to-transparent opacity-60 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg"
      >
        <div className="rounded-3xl border border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#162233] p-8 shadow-hard sm:p-10">
          {/* En-tête */}
          <div className="mb-8 text-center">
            <Badge className="mb-4 inline-flex items-center gap-1.5 border-[#3D6485]/20 bg-[#3D6485]/10 text-[#3D6485]">
              <LogoIcon size={40} />
              {t('eyebrow')}
            </Badge>
            <h1 className="mb-3 text-2xl font-bold leading-snug sm:text-3xl">
              {t('title')}
            </h1>
            <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1] sm:text-base">
              {t('subtitle')}
            </p>
          </div>

          {/* Identifiants */}
          <div className="space-y-3">
            {rows.map(({ key, Icon, label, value }, i) => (
              <motion.button
                type="button"
                key={key}
                onClick={() => handleCopy(key, value)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                className="group flex w-full items-center gap-4 rounded-2xl border border-[#D6DEE7] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0F172A] px-4 py-3.5 text-left transition-colors hover:border-[#3D6485]/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3D6485]/10 text-[#3D6485]">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-[#6B7280] dark:text-[#CBD5E1]">{label}</span>
                  <span className="block truncate font-mono text-sm font-semibold text-[#111827] dark:text-[#F8FAFC]">
                    {value}
                  </span>
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#6B7280] transition-colors group-hover:bg-[#3D6485]/10 group-hover:text-[#3D6485] dark:text-[#CBD5E1]">
                  {copiedField === key ? (
                    <Check className="h-4 w-4 text-[#16C784]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </span>
              </motion.button>
            ))}
          </div>

          <p className="mt-5 text-center text-xs text-[#6B7280] dark:text-[#CBD5E1]">
            {t('hint')}
          </p>

          {/* Navigation */}
          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            <Link href="/">
              <Button
                variant="outline"
                className="w-full border-[#D6DEE7] text-[#6B7280] hover:border-[#3D6485]/40 hover:text-[#3D6485] dark:border-[#334155] dark:text-[#CBD5E1] sm:w-auto"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t('back')}
              </Button>
            </Link>
            <a href={APP_LOGIN_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button className="w-full bg-[#3D6485] text-white shadow-soft transition-all hover:bg-[#335776] hover:shadow-medium sm:w-auto">
                {t('next')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}