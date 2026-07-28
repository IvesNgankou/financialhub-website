export const metadata = {
  title: 'À propos - FinancialHub',
  description: 'Découvrez FinancialHub, la solution de gestion des dépenses pour PME africaines.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] px-4 py-16">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-[#111827] dark:text-[#F8FAFC]">
          À propos de <span className="text-[#3D6485]">FinancialHub</span>
        </h1>
        <div className="mt-8 space-y-6 text-[#6B7280] dark:text-[#CBD5E1] leading-relaxed">
          <p>
            FinancialHub est une application de gestion des dépenses professionnelles destinée aux 
            petites et moyennes entreprises. Elle permet à une entreprise de digitaliser entièrement 
            le cycle de vie d'une dépense : déclaration par l'employé, validation par la direction, 
            suivi budgétaire par catégorie, et traçabilité complète via des reçus générés automatiquement.
          </p>
          <p>
            Le projet répond à un besoin concret observé dans le tissu économique camerounais et 
            plus largement africain : de nombreuses PME gèrent encore leurs notes de frais sur papier 
            ou via des tableurs partagés, sans contrôle budgétaire en temps réel ni traçabilité fiable.
          </p>
          <h2 className="text-2xl font-semibold text-[#111827] dark:text-[#F8FAFC] mt-8">Nos objectifs</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Offrir une expérience de déclaration de dépense rapide et sans friction pour l'employé</li>
            <li>Donner à la direction (CEO) une vision claire et en temps réel de l'état des dépenses et des budgets</li>
            <li>Garantir une isolation stricte des données entre entreprises (multi-tenant)</li>
            <li>Fournir une plateforme d'onboarding sécurisée, supervisée par un Super Administrateur</li>
          </ul>
        </div>
      </div>
    </div>
  )
}