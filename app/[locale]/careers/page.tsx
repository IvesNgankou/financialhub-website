export const metadata = {
  title: 'Carrières - FinancialHub',
  description: 'Rejoignez l\'équipe FinancialHub.',
}

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] px-4 py-16">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-[#111827] dark:text-[#F8FAFC]">
          Rejoignez <span className="text-[#3D6485]">FinancialHub</span>
        </h1>
        <p className="mt-2 text-[#6B7280] dark:text-[#CBD5E1]">
          Construisons ensemble l'avenir de la gestion financière en Afrique.
        </p>
        <div className="mt-8 grid gap-4">
          <div className="bg-white dark:bg-[#162233] rounded-2xl p-6 border border-[#D6DEE7] dark:border-[#334155] shadow-soft">
            <h3 className="text-lg font-semibold text-[#111827] dark:text-[#F8FAFC]">Développeur Flutter Senior</h3>
            <p className="text-[#6B7280] dark:text-[#CBD5E1]">Douala, Cameroun - Temps plein</p>
          </div>
          <div className="bg-white dark:bg-[#162233] rounded-2xl p-6 border border-[#D6DEE7] dark:border-[#334155] shadow-soft">
            <h3 className="text-lg font-semibold text-[#111827] dark:text-[#F8FAFC]">Product Designer</h3>
            <p className="text-[#6B7280] dark:text-[#CBD5E1]">Douala, Cameroun - Temps plein</p>
          </div>
          <div className="bg-white dark:bg-[#162233] rounded-2xl p-6 border border-[#D6DEE7] dark:border-[#334155] shadow-soft">
            <h3 className="text-lg font-semibold text-[#111827] dark:text-[#F8FAFC]">Chargé de Clientèle</h3>
            <p className="text-[#6B7280] dark:text-[#CBD5E1]">Douala, Cameroun - Temps plein</p>
          </div>
        </div>
      </div>
    </div>
  )
}