export const metadata = {
  title: 'Blog - FinancialHub',
  description: 'Articles et conseils sur la gestion financière des PME.',
}

const articles = [
  {
    title: 'Comment digitaliser la gestion de vos notes de frais',
    date: '15 juillet 2026',
    excerpt: 'Découvrez comment passer des processus manuels à une gestion digitalisée de vos dépenses professionnelles.',
    category: 'Guide',
  },
  {
    title: '5 erreurs à éviter dans la gestion budgétaire de votre PME',
    date: '8 juillet 2026',
    excerpt: 'Les erreurs les plus courantes et comment les éviter pour mieux gérer votre trésorerie.',
    category: 'Conseils',
  },
  {
    title: 'Pourquoi adopter une solution SaaS pour vos dépenses',
    date: '1 juillet 2026',
    excerpt: 'Les avantages d\'une solution cloud pour la gestion financière de votre entreprise.',
    category: 'Analyse',
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] px-4 py-16">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-[#111827] dark:text-[#F8FAFC]">
          Blog <span className="text-[#3D6485]">FinancialHub</span>
        </h1>
        <p className="mt-2 text-[#6B7280] dark:text-[#CBD5E1]">
          Articles et conseils pour mieux gérer vos finances professionnelles.
        </p>
        <div className="mt-8 space-y-6">
          {articles.map((article) => (
            <div key={article.title} className="bg-white dark:bg-[#162233] rounded-2xl p-6 border border-[#D6DEE7] dark:border-[#334155] shadow-soft">
              <span className="text-xs font-medium text-[#3D6485] bg-[#3D6485]/10 px-3 py-1 rounded-full">
                {article.category}
              </span>
              <h2 className="text-xl font-semibold text-[#111827] dark:text-[#F8FAFC] mt-2">{article.title}</h2>
              <p className="text-[#6B7280] dark:text-[#CBD5E1] mt-2">{article.excerpt}</p>
              <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1] mt-3">{article.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}