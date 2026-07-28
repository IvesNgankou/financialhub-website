// components/shared/Navbar.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { useTheme } from '@/components/providers/ThemeProvider';
import { Search, Sun, Moon, Menu, X, ArrowRight, SearchX } from 'lucide-react';
import { LogoIcon } from './Logo';
import { LanguageSelector } from './LanguageSelector';
import { searchSite } from '@/lib/search-data';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/features', label: t('features') },
    // { href: '/pricing', label: t('pricing') },
    { href: '/testimonials', label: t('testimonials') },
    { href: '/faq', label: t('faq') },
    { href: '/contact', label: t('contact') },
  ];

  const liveResults = searchOpen ? searchSite(locale, searchQuery).slice(0, 5) : [];

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery('');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      closeSearch();
    }
  };

  // Fermer au clic en dehors, et avec Échap
  useEffect(() => {
    if (!searchOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        closeSearch();
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [searchOpen]);

  return (
    <>
      {/* Barre de navigation flottante */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl rounded-2xl border border-[#D6DEE7] dark:border-[#334155] bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md shadow-soft transition-all">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-[#3D6485] dark:text-[#F8FAFC] shrink-0">
            <LogoIcon size={32} />
            <span>FinancialHub</span>
          </Link>

          {/* Liens de navigation (desktop) */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-[#3D6485] ${
                  pathname === link.href ? 'text-[#3D6485]' : 'text-[#6B7280] dark:text-[#CBD5E1]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions à droite */}
          <div className="flex items-center gap-2">
            {/* Recherche */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className={`p-2 rounded-full transition-colors ${
                searchOpen
                  ? 'bg-[#3D6485]/10 text-[#3D6485]'
                  : 'hover:bg-[#F8FAFC] dark:hover:bg-[#162233] text-[#6B7280] dark:text-[#CBD5E1]'
              }`}
              aria-label="Rechercher"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Sélecteur de langue */}
            <LanguageSelector />

            {/* Thème */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-[#F8FAFC] dark:hover:bg-[#162233] text-[#6B7280] dark:text-[#CBD5E1] transition-colors"
              aria-label="Changer de thème"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Connexion - ouvre le parcours de choix (employé / entreprise) */}
            <a href="/auth-choice">
              <button className="hidden md:block px-5 py-2 text-sm font-medium bg-[#3D6485] text-white rounded-lg hover:bg-[#335776] transition-colors shadow-soft">
                {t('signin')}
              </button>
            </a>

            {/* Menu mobile */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-[#162233] transition-colors"
              aria-label="Menu"
            >
              {isOpen ? <X className="h-6 w-6 text-[#6B7280]" /> : <Menu className="h-6 w-6 text-[#6B7280]" />}
            </button>
          </div>
        </div>

        {/* Barre de recherche extensible, avec résultats en direct */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              ref={searchBoxRef}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#D6DEE7] dark:border-[#334155]"
            >
              <div className="px-4 pt-4 pb-2">
                <form onSubmit={handleSearch} className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#3D6485]" />
                  <input
                    type="text"
                    placeholder={t('search')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#F8FAFC] dark:bg-[#162233] border-2 border-[#D6DEE7] dark:border-[#334155] rounded-2xl pl-11 pr-10 py-3 text-sm text-[#111827] dark:text-[#F8FAFC] placeholder-[#6B7280] dark:placeholder-[#CBD5E1] focus:outline-none focus:border-[#3D6485] focus:ring-4 focus:ring-[#3D6485]/10 transition-all"
                    autoFocus
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#6B7280] hover:bg-[#D6DEE7]/40 dark:text-[#CBD5E1] dark:hover:bg-[#334155] transition-colors"
                      aria-label="Effacer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </form>
              </div>

              {/* Résultats en direct */}
              <div className="px-4 pb-4">
                {searchQuery.trim() === '' ? (
                  <p className="text-xs text-[#6B7280] dark:text-[#CBD5E1] px-1 py-2">
                   
                  </p>
                ) : liveResults.length > 0 ? (
                  <div className="space-y-1">
                    {liveResults.map((item) => (
                      <Link
                        key={item.href + item.title}
                        href={item.href}
                        onClick={closeSearch}
                        className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 hover:bg-[#3D6485]/5 transition-colors"
                      >
                        <div className="min-w-0">
                          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#3D6485] bg-[#3D6485]/10 rounded-full px-2 py-0.5 mr-2">
                            {item.category}
                          </span>
                          <span className="text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">{item.title}</span>
                          <p className="text-xs text-[#6B7280] dark:text-[#CBD5E1] truncate">{item.description}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#6B7280] dark:text-[#CBD5E1] group-hover:text-[#3D6485] group-hover:translate-x-0.5 transition-all" />
                      </Link>
                    ))}
                    <button
                      onClick={handleSearch}
                      className="w-full text-center text-xs font-medium text-[#3D6485] hover:underline pt-2"
                    >
                      {locale === 'en' ? 'See all results' : 'Voir tous les résultats'} →
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 px-3 py-3 text-sm text-[#6B7280] dark:text-[#CBD5E1]">
                    <SearchX className="h-4 w-4" />
                    {locale === 'en' ? 'No results found.' : 'Aucun résultat trouvé.'}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Menu mobile */}
        {isOpen && (
          <div className="md:hidden border-t border-[#D6DEE7] dark:border-[#334155] px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block text-sm font-medium transition-colors hover:text-[#3D6485] ${
                  pathname === link.href ? 'text-[#3D6485]' : 'text-[#6B7280] dark:text-[#CBD5E1]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-2">
              <a href="/auth-choice" onClick={() => setIsOpen(false)}>
                <button className="w-full px-4 py-2 text-sm font-medium bg-[#3D6485] text-white rounded-lg hover:bg-[#335776] transition-colors shadow-soft">
                  {t('signin')}
                </button>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Espace réservé pour éviter le chevauchement */}
      <div className="h-20" />
    </>
  );
}