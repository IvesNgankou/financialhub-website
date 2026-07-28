'use client'

import { motion } from 'framer-motion'
import { Building2, UserPlus, Receipt, CheckCircle, TrendingUp, FilePieChart } from 'lucide-react'

const steps = [
  { icon: Building2, title: 'Créer votre entreprise', description: 'Inscrivez-vous en quelques minutes et créez votre espace FinancialHub.' },
  { icon: UserPlus, title: 'Inviter vos employés', description: 'Ajoutez vos collaborateurs et définissez leurs rôles et permissions.' },
  { icon: Receipt, title: 'Déclarer les dépenses', description: 'Les employés soumettent leurs dépenses en quelques clics.' },
  { icon: CheckCircle, title: 'Validation hiérarchique', description: 'Le CEO valide ou rejette les dépenses avec un retour immédiat.' },
  { icon: TrendingUp, title: 'Suivi budgétaire', description: 'Visualisez en temps réel l\'état de vos budgets par catégorie.' },
  { icon: FilePieChart, title: 'Rapports et analyses', description: 'Générez automatiquement des rapports PDF et des analyses.' },
]

export function HowItWorks() {
  return (
    <section className="px-4 py-20 md:py-32 bg-[#F8FAFC] dark:bg-[#1F2937]">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Comment <span className="gradient-text">FinancialHub</span> fonctionne
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Une approche intuitive en 6 étapes pour maîtriser vos finances
          </p>
        </motion.div>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#6D5DF6] via-[#8B5CF6] to-[#00D4AA] lg:block" />
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex flex-col items-center gap-6 lg:flex-row ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background shadow-medium ring-4 ring-[#6D5DF6]/20">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#6D5DF6] to-[#8B5CF6] text-sm font-bold text-white">
                      {index + 1}
                    </div>
                  </div>
                </div>
                <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className="group rounded-2xl border bg-card p-6 shadow-soft transition-all hover:shadow-medium">
                    <div className={`flex items-center gap-3 lg:${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                      <div className="rounded-xl bg-[#6D5DF6]/10 p-2.5 text-[#6D5DF6]">
                        <step.icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-xl font-semibold">{step.title}</h3>
                    </div>
                    <p className={`mt-2 text-muted-foreground lg:${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                      {step.description}
                    </p>
                  </div>
                </div>
                <div className="hidden lg:block lg:w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}