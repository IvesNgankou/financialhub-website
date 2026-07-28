'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

const budgets = [
  { name: 'Marketing', allocated: 5000, spent: 450, color: '#6D5DF6' },
  { name: 'Communication', allocated: 3000, spent: 0, color: '#8B5CF6' },
  { name: 'RH', allocated: 2000, spent: 0, color: '#00D4AA' },
]

export function BudgetsPreview() {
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
          <Badge className="mb-4 border-[#6D5DF6]/20 bg-[#6D5DF6]/10 text-[#6D5DF6]">
            Suivi des enveloppes
          </Badge>
          <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Budgets <span className="gradient-text">par catégorie</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Suivez vos enveloppes budgétaires en temps réel
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {budgets.map((budget, index) => {
            const percentage = (budget.spent / budget.allocated) * 100
            return (
              <motion.div
                key={budget.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="shadow-soft hover:shadow-medium transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">{budget.name}</h3>
                      <Badge style={{ backgroundColor: budget.color + '20', color: budget.color }}>
                        {budget.spent} / {budget.allocated} FCFA
                      </Badge>
                    </div>
                    <Progress value={percentage} className="h-2" style={{ backgroundColor: budget.color + '30' }} />
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                      <span>{budget.spent} FCFA consommés</span>
                      <span>{budget.allocated - budget.spent} FCFA restants</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}