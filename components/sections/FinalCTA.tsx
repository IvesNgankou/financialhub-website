'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight,  CreditCard } from 'lucide-react'

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden px-4 py-20 md:py-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-radial from-[#6D5DF6]/20 to-transparent opacity-50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-gradient-radial from-[#00D4AA]/20 to-transparent opacity-50 blur-3xl" />
      </div>
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-gradient-to-br from-[#6D5DF6]/10 to-[#00D4AA]/10 p-12 text-center shadow-hard backdrop-blur-sm"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#6D5DF6]/10 px-3 py-1 text-sm text-[#6D5DF6]">
            < CreditCard className="h-4 w-4" />
            Prêt à commencer
          </div>
          <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Gérez vos dépenses comme un{' '}
            <span className="gradient-text">pro</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Rejoignez des centaines d'entreprises africaines qui font confiance à FinancialHub.
            Commencez dès aujourd'hui et gagnez du temps sur vos processus financiers.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="gradient-bg text-white shadow-glow">
              Essayer gratuitement
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              Demander une démo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}