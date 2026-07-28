export const metadata = {
  title: 'Mentions légales - FinancialHub',
  description: 'Mentions légales de FinancialHub.',
}

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] px-4 py-16">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-[#111827] dark:text-[#F8FAFC]">
          Mentions <span className="text-[#3D6485]">légales</span>
        </h1>
        <div className="mt-8 space-y-4 text-[#6B7280] dark:text-[#CBD5E1] leading-relaxed">
          <h2 className="text-xl font-semibold text-[#111827] dark:text-[#F8FAFC]">Éditeur du site</h2>
          <p>
            FinancialHub<br />
            Douala, Cameroun<br />
            Email : contact@financialhub.com
          </p>
          <h2 className="text-xl font-semibold text-[#111827] dark:text-[#F8FAFC]">Hébergement</h2>
          <p>Supabase Inc.</p>
          <h2 className="text-xl font-semibold text-[#111827] dark:text-[#F8FAFC]">Propriété intellectuelle</h2>
          <p>Tous les contenus présents sur ce site sont protégés par le droit d'auteur.</p>
        </div>
      </div>
    </div>
  )
}