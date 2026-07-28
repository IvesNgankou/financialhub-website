// lib/search-data.ts
export type SearchItem = {
  title: string
  description: string
  href: string
  category: string
}

const DATA: Record<'fr' | 'en', SearchItem[]> = {
  fr: [
    { title: 'Accueil', description: "Suivez vos dépenses en toute simplicité avec FinancialHub.", href: '/', category: 'Pages' },
    { title: 'Fonctionnalités', description: "Découvrez tout ce que FinancialHub permet de faire pour votre entreprise.", href: '/features', category: 'Pages' },
    { title: 'Tarifs', description: "Consultez nos formules et choisissez celle qui convient à votre entreprise.", href: '/pricing', category: 'Pages' },
    { title: 'Témoignages', description: "Ce que nos clients disent de FinancialHub.", href: '/testimonials', category: 'Pages' },
    { title: 'FAQ', description: "Réponses aux questions fréquentes sur FinancialHub.", href: '/faq', category: 'Pages' },
    { title: 'Contact', description: "Contactez notre équipe pour toute question.", href: '/contact', category: 'Pages' },
    { title: 'À propos', description: "En savoir plus sur FinancialHub et notre mission.", href: '/about', category: 'Pages' },
    { title: 'Blog', description: "Articles et actualités autour de la gestion financière.", href: '/blog', category: 'Pages' },
    { title: 'Carrières', description: "Rejoignez l'équipe FinancialHub.", href: '/careers', category: 'Pages' },
    { title: 'Démonstration', description: "Essayez FinancialHub avec un compte de démonstration.", href: '/demo', category: 'Pages' },
    { title: 'Connexion', description: "Connectez-vous à votre compte FinancialHub.", href: '/login', category: 'Pages' },
    { title: 'Mentions légales', description: "Informations légales concernant FinancialHub.", href: '/legal/mentions-legales', category: 'Légal' },
    { title: "Conditions générales d'utilisation", description: "Les CGU de FinancialHub.", href: '/legal/cgu', category: 'Légal' },
    { title: 'Politique de cookies', description: "Comment FinancialHub utilise les cookies.", href: '/legal/cookies', category: 'Légal' },
    { title: 'Politique de confidentialité', description: "Comment vos données sont protégées.", href: '/legal/confidentialite', category: 'Légal' },
    { title: 'Suivi des dépenses', description: "Automatisez la saisie et le suivi de vos dépenses au quotidien.", href: '/features', category: 'Fonctionnalités' },
    { title: 'Gestion budgétaire', description: "Créez des budgets par équipe et suivez-les en temps réel.", href: '/features', category: 'Fonctionnalités' },
    { title: 'Rapports et PDF', description: "Générez des rapports de dépenses en PDF en un clic.", href: '/features', category: 'Fonctionnalités' },
    { title: 'Multi-entreprises', description: "Gérez plusieurs entreprises depuis un seul compte.", href: '/features', category: 'Fonctionnalités' },
  ],
  en: [
    { title: 'Home', description: "Track your expenses with total simplicity with FinancialHub.", href: '/', category: 'Pages' },
    { title: 'Features', description: "Discover everything FinancialHub can do for your business.", href: '/features', category: 'Pages' },
    { title: 'Pricing', description: "Check our plans and choose the one that fits your business.", href: '/pricing', category: 'Pages' },
    { title: 'Testimonials', description: "What our customers say about FinancialHub.", href: '/testimonials', category: 'Pages' },
    { title: 'FAQ', description: "Answers to frequently asked questions about FinancialHub.", href: '/faq', category: 'Pages' },
    { title: 'Contact', description: "Get in touch with our team for any question.", href: '/contact', category: 'Pages' },
    { title: 'About', description: "Learn more about FinancialHub and our mission.", href: '/about', category: 'Pages' },
    { title: 'Blog', description: "Articles and news about financial management.", href: '/blog', category: 'Pages' },
    { title: 'Careers', description: "Join the FinancialHub team.", href: '/careers', category: 'Pages' },
    { title: 'Demo', description: "Try FinancialHub with a demo account.", href: '/demo', category: 'Pages' },
    { title: 'Sign in', description: "Sign in to your FinancialHub account.", href: '/login', category: 'Pages' },
    { title: 'Legal notice', description: "Legal information about FinancialHub.", href: '/legal/mentions-legales', category: 'Legal' },
    { title: 'Terms of use', description: "FinancialHub terms of use.", href: '/legal/cgu', category: 'Legal' },
    { title: 'Cookie policy', description: "How FinancialHub uses cookies.", href: '/legal/cookies', category: 'Legal' },
    { title: 'Privacy policy', description: "How your data is protected.", href: '/legal/confidentialite', category: 'Legal' },
    { title: 'Expense tracking', description: "Automate the entry and tracking of your daily expenses.", href: '/features', category: 'Features' },
    { title: 'Budget management', description: "Create budgets per team and track them in real time.", href: '/features', category: 'Features' },
    { title: 'Reports and PDF', description: "Generate expense reports as PDF in one click.", href: '/features', category: 'Features' },
    { title: 'Multi-company', description: "Manage multiple companies from a single account.", href: '/features', category: 'Features' },
  ],
}

export function getSearchData(locale: string): SearchItem[] {
  return DATA[locale === 'en' ? 'en' : 'fr']
}

export function searchSite(locale: string, query: string): SearchItem[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return getSearchData(locale).filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
  )
}