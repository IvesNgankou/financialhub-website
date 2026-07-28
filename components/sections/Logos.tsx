'use client'

import { motion } from 'framer-motion'

const logos = [
  'AfriTech Solutions',
  'EcoBank Cameroun',
  'Orange Sénégal',
  'MTN Côte d\'Ivoire',
  'Afriland First Bank',
  'Camtel Cameroun',
]

export function Logos() {
  return (
    <section className="border-y border-border/40 bg-[#F8FAFC] dark:bg-[#1F2937] px-4 py-12 md:py-16">
      <div className="container mx-auto max-w-7xl">
        <p className="mb-8 text-center text-sm font-medium text-muted-foreground">
          Ils nous font confiance
        </p>
        <div className="grid grid-cols-3 gap-8 opacity-50 grayscale transition-opacity hover:opacity-100 md:grid-cols-6">
          {logos.map((name, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="flex items-center justify-center"
            >
              <div className="flex h-12 w-24 items-center justify-center rounded-lg bg-white dark:bg-[#1F2937] text-sm font-semibold text-muted-foreground shadow-soft">
                {name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}