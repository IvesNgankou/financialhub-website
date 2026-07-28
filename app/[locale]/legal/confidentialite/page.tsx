export const metadata = {
  title: 'Politique de confidentialité - FinancialHub',
  description: 'Politique de confidentialité de FinancialHub.',
}

export default function ConfidentialitePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] px-4 py-16">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-[#111827] dark:text-[#F8FAFC]">
          Politique de <span className="text-[#3D6485]">confidentialité</span>
        </h1>
        <div className="mt-8 space-y-4 text-[#6B7280] dark:text-[#CBD5E1] leading-relaxed">
          <p>
            FinancialHub s'engage à protéger vos données personnelles. Conformément au RGPD, 
            nous mettons en œuvre toutes les mesures nécessaires pour garantir la sécurité 
            et la confidentialité de vos informations.
          </p>
          <h2 className="text-xl font-semibold text-[#111827] dark:text-[#F8FAFC]">Données collectées</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Nom, prénom, email</li>
            <li>Informations professionnelles (poste, entreprise)</li>
            <li>Données de connexion</li>
          </ul>
          <h2 className="text-xl font-semibold text-[#111827] dark:text-[#F8FAFC]">Finalités</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Gestion de votre compte FinancialHub</li>
            <li>Envoi de notifications liées à vos dépenses</li>
            <li>Amélioration de nos services</li>
          </ul>
        </div>
      </div>
    </div>
  )
}