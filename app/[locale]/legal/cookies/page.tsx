export const metadata = {
  title: 'Cookies - FinancialHub',
  description: 'Politique des cookies de FinancialHub.',
}

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] px-4 py-16">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-[#111827] dark:text-[#F8FAFC]">
          Politique des <span className="text-[#3D6485]">cookies</span>
        </h1>
        <div className="mt-8 space-y-4 text-[#6B7280] dark:text-[#CBD5E1] leading-relaxed">
          <p>
            FinancialHub utilise des cookies pour améliorer votre expérience sur notre site.
          </p>
          <h2 className="text-xl font-semibold text-[#111827] dark:text-[#F8FAFC]">Types de cookies</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Cookies essentiels</strong> : Nécessaires au fonctionnement du site</li>
            <li><strong>Cookies de performance</strong> : Pour analyser l'utilisation du site</li>
            <li><strong>Cookies de préférences</strong> : Pour mémoriser vos choix</li>
          </ul>
          <h2 className="text-xl font-semibold text-[#111827] dark:text-[#F8FAFC]">Gestion des cookies</h2>
          <p>Vous pouvez à tout moment modifier vos préférences de cookies dans les paramètres de votre navigateur.</p>
        </div>
      </div>
    </div>
  )
}