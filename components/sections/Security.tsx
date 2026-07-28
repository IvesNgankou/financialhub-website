'use client'

import { motion } from 'framer-motion'
import { Shield, Lock, Server, Database, Key, Users, Bell, FileCheck } from 'lucide-react'

const securityFeatures = [
  { icon: Shield, title: 'Supabase Auth', description: 'Authentification sécurisée avec JWT' },
  { icon: Lock, title: 'Row Level Security', description: 'Isolation stricte des données par entreprise' },
  { icon: Server, title: 'PostgreSQL', description: 'Base de données robuste et fiable' },
  { icon: Database, title: 'Edge Functions', description: 'Opérations privilégiées côté serveur' },
  { icon: Key, title: 'JWT Tokens', description: 'Sessions sécurisées avec rafraîchissement' },
  { icon: Users, title: 'Multi-tenant', description: 'Isolation complète des données entre sociétés' },
  { icon: Bell, title: 'Realtime', description: 'Mises à jour en temps réel sécurisées' },
  { icon: FileCheck, title: 'Confidentialité', description: 'Protection des données personnelles' },
]

export function Security() {
  return (
    <section id="security" className="px-4 py-20 md:py-32 bg-[#F8FAFC] dark:bg-[#1F2937]">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#6D5DF6]/10 px-3 py-1 text-sm text-[#6D5DF6]">
            <Shield className="h-4 w-4" />
            Sécurité maximale
          </div>
          <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Sécurité <span className="gradient-text">de niveau bancaire</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Une infrastructure sécurisée pour protéger vos données financières
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {securityFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="group rounded-2xl border bg-card p-6 shadow-soft transition-all hover:shadow-medium hover:-translate-y-1"
            >
              <div className="mb-4 inline-block rounded-xl bg-[#6D5DF6]/10 p-3 text-[#6D5DF6]">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}