'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { Search, Sun, Moon, Globe, Menu, X } from 'lucide-react'
import { LogoIcon } from './shared/Logo'

export function Navbar() {
  const { theme, setTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <header className="w-full border-b border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#0F172A] shadow-soft">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-[#3D6485] dark:text-[#F8FAFC] shrink-0">
          <LogoIcon size={32} />
          <span>FinancialHub</span>
        </Link>

        {/* Barre de recherche */}
        <div className="hidden md:flex flex-1 max-w-md relative">
          <input
            type="text"
            placeholder="Rechercher..."
            className="w-full bg-[#F8FAFC] dark:bg-[#162233] border border-[#D6DEE7] dark:border-[#334155] rounded-full px-4 py-2 pl-10 text-sm text-[#111827] dark:text-[#F8FAFC] placeholder-[#6B7280] dark:placeholder-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#3D6485] focus:border-transparent transition-all"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280] dark:text-[#CBD5E1]" />
        </div>

        {/* Actions à droite */}
        <div className="flex items-center gap-2">
          {/* Langue */}
          <button className="p-2 rounded-full hover:bg-[#F8FAFC] dark:hover:bg-[#162233] text-[#6B7280] dark:text-[#CBD5E1] transition-colors">
            <Globe className="h-5 w-5" />
          </button>

          {/* Thème */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full hover:bg-[#F8FAFC] dark:hover:bg-[#162233] text-[#6B7280] dark:text-[#CBD5E1] transition-colors"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {/* Connexion (bouton) */}
          <button className="hidden md:block px-4 py-2 text-sm font-medium text-[#3D6485] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#162233] rounded-lg transition-colors">
            s'inscrire
          </button>
          <button className="hidden md:block px-4 py-2 text-sm font-medium text-[#3D6485] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#162233] rounded-lg transition-colors">
            Connexion
          </button>

          {/* Essai gratuit */}
          <button className="hidden md:block px-5 py-2 text-sm font-medium bg-[#3D6485] text-white rounded-lg hover:bg-[#335776] transition-colors shadow-soft">
            Essai gratuit
          </button>

          {/* Menu mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-[#162233] transition-colors"
          >
            {isOpen ? <X className="h-6 w-6 text-[#6B7280]" /> : <Menu className="h-6 w-6 text-[#6B7280]" />}
          </button>
        </div>
      </div>

      {/* Menu mobile déroulant */}
      {isOpen && (
        <div className="md:hidden border-t border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#0F172A] p-4 space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full bg-[#F8FAFC] dark:bg-[#162233] border border-[#D6DEE7] dark:border-[#334155] rounded-full px-4 py-2 pl-10 text-sm text-[#111827] dark:text-[#F8FAFC] placeholder-[#6B7280] dark:placeholder-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#3D6485]"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280] dark:text-[#CBD5E1]" />
          </div>
          <button className="w-full text-left px-4 py-2 text-sm font-medium text-[#3D6485] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#162233] rounded-lg transition-colors">
            s'incrire
          </button>
          <button className="w-full text-left px-4 py-2 text-sm font-medium text-[#3D6485] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#162233] rounded-lg transition-colors">
            Connexion
          </button>
        </div>
      )}
    </header>
  )
}