import { Testimonials } from '@/components/sections/Testimonials'
import { FinalCTA } from '@/components/sections/FinalCTA'

export const metadata = {
  title: 'Avis clients - FinancialHub',
  description: 'Découvrez ce que nos clients disent de FinancialHub.',
}

export default function TestimonialsPage() {
  return (
    <>
      <section className="pt-20 pb-8 text-center">
        <h1 className="text-4xl font-bold md:text-5xl">
          Avis clients - <span className="gradient-text">FinancialHub</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Des retours authentiques de professionnels qui utilisent FinancialHub au quotidien.
        </p>
      </section>
      <Testimonials />
      <FinalCTA />
    </>
  )
}