// app/faq/page.tsx - Server Component
import { FAQContent } from './FAQContent'

export const metadata = {
  title: 'FAQ - FinancialHub | Questions fréquentes sur la gestion des dépenses',
  description: 'Trouvez toutes les réponses aux questions fréquentes sur FinancialHub : inscription, gestion des dépenses, budgets, sécurité, rôles et bien plus encore.',
  openGraph: {
    title: 'FAQ - FinancialHub',
    description: 'Toutes les réponses à vos questions sur FinancialHub, la solution SaaS de gestion des dépenses pour PME africaines.',
  },
}

export default function FAQPage() {
  return (
    <>
      <section className="pt-24 pb-8 text-center px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold md:text-5xl">
            Foire aux <span className="text-[#3D6485]">questions</span>
          </h1>
          <p className="mt-4 text-lg text-[#6B7280] dark:text-[#CBD5E1] max-w-2xl mx-auto">
            À propos de l'application de gestion des dépenses FinancialHub.
            Trouvez toutes les réponses à vos questions.
          </p>
        </div>
      </section>
      <FAQContent />
    </>
  )
}