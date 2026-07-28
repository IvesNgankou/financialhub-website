'use client'

import { motion } from 'framer-motion'
import { 
  CreditCard, PiggyBank, Users, Bell, FileText, 
  LayoutDashboard, TrendingUp, Clock, Building2, ArrowRight, Star, Download, Zap, Shield, Camera, PieChart, FileBarChart2 } from 'lucide-react'
import { Person2 } from '@/components/illustrations/Person2'
import { Person3 } from '@/components/illustrations/Person3'

const features = [
  {
    icon: CreditCard,
    title: 'Gestion des dépenses',
    description: 'Déclarez, suivez et catégorisez vos dépenses en quelques clics.',
  },
  {
    icon: PiggyBank,
    title: 'Budgets intelligents',
    description: 'Créez des budgets par catégorie et recevez des alertes en cas de dépassement.',
  },
  {
    icon: Users,
    title: 'Validation hiérarchique',
    description: 'Circuit de validation personnalisé avec approbations en plusieurs étapes.',
  },
  {
    icon: Bell,
    title: 'Notifications temps réel',
    description: 'Soyez informé instantanément des nouvelles demandes et validations.',
  },
  {
    icon: FileText,
    title: 'Rapports PDF',
    description: 'Générez automatiquement des reçus et rapports professionnels.',
  },
  {
    icon: LayoutDashboard,
    title: 'Tableau de bord',
    description: 'Visualisez vos données financières avec des graphiques et indicateurs clés.',
  },
  {
    icon: TrendingUp,
    title: 'Suivi budgétaire',
    description: 'Suivez en temps réel l\'évolution de vos budgets et prévisions.',
  },
  {
    icon: Clock,
    title: 'Historique complet',
    description: 'Accédez à l\'historique détaillé de toutes vos transactions.',
  },
  {
    icon: Building2,
    title: 'Multi-entreprises',
    description: 'Gérez plusieurs sociétés à partir d\'une seule interface.',
  },
]

export function Features() {
  return (
    <section className="px-1 py-2 md:py-3">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >

        </motion.div>
        {/* Grille des autres fonctionnalités (9 cartes) */}
        <div className="mt-1 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl border bg-card p-6 shadow-soft transition-all hover:shadow-medium hover:-translate-y-1"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#6D5DF6]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative z-10">
                <div className="mb-4 inline-block rounded-xl bg-[#6D5DF6]/10 p-3 text-[#6D5DF6]">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        {/* Grille des fonctionnalités avec illustrations */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Feature 1 : avec Person2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl border bg-card p-6 shadow-soft transition-all hover:shadow-medium hover:-translate-y-1"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#6D5DF6]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative z-10">
              <div className="mb-4 flex justify-center">
                <div className="w-32 h-32">
                  <div className="flex justify-center mb-6">
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#6D5DF6] to-[#8B5CF6] shadow-lg shadow-[#6D5DF6]/30">
                      <div className="absolute inset-0 rounded-3xl bg-white/10" />
                      <Camera className="h-11 w-11 text-white relative z-10" strokeWidth={1.75} />
                      <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-white flex items-center justify-center shadow-md">
                        <span className="h-2 w-2 rounded-full bg-[#6D5DF6]" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="mb-2 text-center text-xl font-semibold">Suivi mobile</h3>
              <p className="text-center text-sm text-muted-foreground">
                Prenez des photos des reçus en déplacement et ajoutez-les aux transactions.
              </p>
            </div>
          </motion.div>

          {/* Feature 2 : avec Person3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl border bg-card p-6 shadow-soft transition-all hover:shadow-medium hover:-translate-y-1"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#8B5CF6]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative z-10">
              <div className="mb-4 flex justify-center">
                <div className="w-32 h-32">
                  <div className="flex justify-center mb-6">
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#00D4AA] to-[#0EA5E9] shadow-lg shadow-[#00D4AA]/30">
                      <div className="absolute inset-0 rounded-3xl bg-white/10" />
                      <PieChart className="h-11 w-11 text-white relative z-10" strokeWidth={1.75} />
                      <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-white flex items-center justify-center shadow-md">
                        <span className="h-2 w-2 rounded-full bg-[#00D4AA]" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="mb-2 text-center text-xl font-semibold">Visualisation</h3>
              <p className="text-center text-sm text-muted-foreground">
                Analysez vos habitudes de dépenses avec des graphiques et résumés.
              </p>
            </div>
          </motion.div>

          {/* Feature 3 : carte classique */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl border bg-card p-6 shadow-soft transition-all hover:shadow-medium hover:-translate-y-1"
          >
            <div className="flex justify-center mb-6">
  <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#3D6485] to-[#2A4E6D] shadow-lg shadow-[#3D6485]/30">
    <div className="absolute inset-0 rounded-3xl bg-white/10" />
    <FileBarChart2 className="h-11 w-11 text-white relative z-10" strokeWidth={1.75} />
    <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-white flex items-center justify-center shadow-md">
      <span className="h-2 w-2 rounded-full bg-[#3D6485]" />
    </span>
  </div>
</div>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00D4AA]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative z-19">
              
              <h3 className="mb-10 text-center text-xl font-semibold">  </h3>
              <h3 className="mb-9 text-center text-xl font-semibold">  </h3>
              <h3 className="mb-2 text-center text-xl font-semibold">Rapports instantanés</h3>
              <p className="text-center text-sm text-muted-foreground">
                Générez des résumés de vos dépenses et exportez en CSV ou PDF.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}