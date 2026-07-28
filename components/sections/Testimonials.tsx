'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Jean Mballa',
    role: 'CEO',
    company: 'AfriTech Solutions',
    content: 'FinancialHub a transformé notre gestion financière. Je valide les dépenses en temps réel et j\'ai une vue complète sur mes budgets.',
    rating: 5,
    initials: 'JM',
  },
  {
    name: 'Sarah Nguemo',
    role: 'Chargée de communication',
    company: 'Agence Digitale',
    content: 'Déclarer mes dépenses n\'a jamais été aussi simple. Je soumets mes notes de frais en quelques clics et je suis notifiée dès qu\'elles sont validées.',
    rating: 5,
    initials: 'SN',
  },
  {
    name: 'Ali Oumar',
    role: 'Responsable Marketing',
    company: 'EcoBank Cameroun',
    content: 'La gestion des budgets par catégorie est un véritable atout. Je vois en temps réel ce qui est consommé et ce qui reste disponible.',
    rating: 4,
    initials: 'AO',
  },
]

export function Testimonials() {
  return (
    <section className="px-4 py-2 md:py-3">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
        </motion.div>

        <div className="mt-1 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border bg-card p-8 shadow-soft transition-all hover:shadow-medium"
            >
              <div className="flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < t.rating ? 'fill-yellow-400' : 'fill-muted'}`} />
                ))}
              </div>
              <p className="mt-4 text-muted-foreground">"{t.content}"</p>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#6D5DF6] to-[#8B5CF6] text-white font-bold text-sm">
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}, {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}