export const metadata = {
  title: 'CGU - FinancialHub',
  description: 'Conditions Générales d\'Utilisation de FinancialHub.',
}

export default function CGUPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] px-4 py-16">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-[#111827] dark:text-[#F8FAFC]">
          Conditions Générales <span className="text-[#3D6485]">d'Utilisation</span>
        </h1>
        <div className="mt-8 space-y-4 text-[#6B7280] dark:text-[#CBD5E1] leading-relaxed">
          <p>Les présentes CGU régissent l'utilisation de la plateforme FinancialHub.</p>
          <h2 className="text-xl font-semibold text-[#111827] dark:text-[#F8FAFC]">1. Acceptation des conditions</h2>
          <p>En utilisant FinancialHub, vous acceptez pleinement les présentes conditions.</p>
          <h2 className="text-xl font-semibold text-[#111827] dark:text-[#F8FAFC]">2. Compte utilisateur</h2>
          <p>Vous êtes responsable de la confidentialité de vos identifiants de connexion.</p>
          <h2 className="text-xl font-semibold text-[#111827] dark:text-[#F8FAFC]">3. Utilisation des données</h2>
          <p>FinancialHub s'engage à protéger vos données conformément à notre politique de confidentialité.</p>
        </div>
      </div>
    </div>
  )
}