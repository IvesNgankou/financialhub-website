import { Features } from '@/components/sections/Features'
import { FinalCTA } from '@/components/sections/FinalCTA'

export const metadata = {
  title: 'Fonctionnalités - FinancialHub',
  description: 'Découvrez toutes les fonctionnalités de FinancialHub pour gérer vos dépenses professionnelles.',
}

export default function FeaturesPage() {
  return (
    <>
      <section className="pt-20 pb-8 text-center">
        <h1 className="text-4xl font-bold md:text-5xl">
          Toutes les <span className="gradient-text">fonctionnalités</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Découvrez comment FinancialHub peut transformer la gestion financière de votre entreprise.
        </p>
      </section>
      <Features />
      <FinalCTA />
    </>
  )
}