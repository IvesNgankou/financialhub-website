'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Comment fonctionne la validation hiérarchique ?',
    answer: 'Les employés soumettent leurs dépenses (ex: "Impression flyers" à 120 FCFA). Le CEO reçoit une notification et peut approuver ou rejeter la demande avec un motif. L\'employé est notifié en temps réel du changement de statut.'
  },
  {
    question: 'Comment sont gérés les budgets ?',
    answer: 'Vous créez des budgets par catégorie (Marketing: 5 000 FCFA, Communication: 3 000 FCFA, RH: 2 000 FCFA). Le système calcule automatiquement le montant consommé en fonction des dépenses validées.'
  },
  {
    question: 'Les données sont-elles sécurisées ?',
    answer: 'Oui ! FinancialHub utilise Supabase avec Row Level Security pour isoler strictement les données de chaque entreprise. Vos données sont protégées par JWT et des politiques de sécurité granulaires.'
  },
  {
    question: 'Puis-je générer des reçus PDF automatiquement ?',
    answer: 'Absolument ! Chaque dépense validée peut être exportée en PDF avec un bandeau coloré et un QR code de vérification, comme sur les captures de l\'application.'
  },
  {
    question: 'Quels rôles utilisateurs sont disponibles ?',
    answer: 'Trois rôles : Super Admin (gestion des entreprises), CEO/Admin (validation, budgets, employés), Employé (déclaration de dépenses, suivi). Chacun a une vue adaptée.'
  },
  {
    question: 'L\'application est-elle disponible en français et anglais ?',
    answer: 'Oui, FinancialHub est entièrement traduit en français et en anglais pour s\'adapter à vos équipes.'
  },
  {
    question: 'Comment inviter mes employés ?',
    answer: 'Le CEO crée un compte employé avec email et poste. L\'employé reçoit un mot de passe temporaire et doit le modifier à la première connexion.'
  },
  {
    question: 'Les notifications fonctionnent-elles en temps réel ?',
    answer: 'Oui ! Grâce à Supabase Realtime, les notifications sont instantanées. Vous recevez des alertes pour les nouvelles dépenses, les validations, les rejets et les seuils de budget.'
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="px-4 py-20 md:py-32 bg-[#F8FAFC] dark:bg-[#1F2937]">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Questions <span className="gradient-text">fréquentes</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Tout ce que vous devez savoir avant de commencer
          </p>
        </motion.div>

        <div className="mt-16 space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.03 }}
              viewport={{ once: true }}
              className="rounded-2xl border bg-card shadow-soft"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between p-6 text-left"
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-sm md:text-base">{faq.question}</span>
                <ChevronDown className={`h-5 w-5 transition-transform ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-muted-foreground">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}