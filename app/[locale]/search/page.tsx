'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] px-4 py-16">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-2xl font-bold text-[#111827] dark:text-[#F8FAFC]">
          Résultats de recherche pour "<span className="text-[#3D6485]">{query}</span>"
        </h1>
        <p className="text-[#6B7280] dark:text-[#CBD5E1] mt-4">
          Aucun résultat trouvé pour le moment. Essayez une autre recherche.
        </p>
        <Link href="/" className="inline-block mt-6 text-[#3D6485] hover:underline">
          ← Retour à l'accueil
        </Link>
      </div>
    </div>
  )
}