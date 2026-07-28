'use client'

import { ThemeProvider as NextThemeProvider } from 'next-themes'
import { LanguageProvider } from '@/components/providers/LanguageProvider'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <LanguageProvider>
        {children}
      </LanguageProvider>
    </NextThemeProvider>
  )
}