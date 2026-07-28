'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { DollarSign, Clock, Shield, Users, Building2, FileText, CheckCircle, AlertCircle } from 'lucide-react'

const stats = [
  { icon: DollarSign, value: 870, label: 'Total déclaré', suffix: ' FCFA' },
  { icon: CheckCircle, value: 1, label: 'Dépenses validées', suffix: '' },
  { icon: Clock, value: 1, label: 'En attente', suffix: '' },
  { icon: AlertCircle, value: 1, label: 'Rejetées', suffix: '' },
  { icon: Users, value: 1, label: 'Employés', suffix: '' },
  { icon: Building2, value: 3, label: 'Budgets actifs', suffix: '' },
  { icon: Shield, value: 100, label: 'Sécurisé', suffix: '%' },
  { icon: FileText, value: 95, label: 'Temps gagné', suffix: '%' },
]

export function Stats() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [counts, setCounts] = useState(stats.map(() => 0))

  useEffect(() => {
    if (isInView) {
      const timers = stats.map((stat, index) => {
        const duration = 2000
        const steps = 60
        const increment = stat.value / steps
        let current = 0
        let step = 0

        return setInterval(() => {
          step++
          current = Math.min(step * increment, stat.value)
          setCounts(prev => {
            const newCounts = [...prev]
            newCounts[index] = Math.round(current)
            return newCounts
          })
        }, duration / steps)
      })

      return () => timers.forEach(timer => clearInterval(timer))
    }
  }, [isInView])

  return (
    <section ref={ref} className="border-y border-border/40 bg-[#F8FAFC] dark:bg-[#1F2937] px-4 py-16 md:py-20">
      <div className="container mx-auto max-w-7xl">
        <p className="mb-12 text-center text-sm font-medium text-muted-foreground">
          Données en temps réel de votre entreprise
        </p>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="text-center"
            >
              <div className="flex items-center justify-center gap-2">
                <stat.icon className="h-5 w-5 text-[#6D5DF6]" />
                <div className="text-2xl font-bold md:text-3xl">
                  {counts[index]}
                  {stat.suffix}
                </div>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 grid grid-cols-3 gap-4 rounded-2xl border bg-card p-6 shadow-soft">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Total alloué</p>
            <p className="text-lg font-bold text-[#6D5DF6]">10 000 FCFA</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Total consommé</p>
            <p className="text-lg font-bold text-[#00D4AA]">450 FCFA</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Restant</p>
            <p className="text-lg font-bold text-[#16C784]">9 550 FCFA</p>
          </div>
        </div>
      </div>
    </section>
  )
}