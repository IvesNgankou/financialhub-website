'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  LayoutDashboard, Users, CreditCard, TrendingUp, 
  Clock, CheckCircle, AlertCircle, DollarSign,
  Eye, Building2, Bell, FileText
} from 'lucide-react'

export function DashboardPreview() {
  return (
    <section className="px-4 py-20 md:py-32">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge className="mb-4 border-[#6D5DF6]/20 bg-[#6D5DF6]/10 text-[#6D5DF6]">
            Aperçu en temps réel
          </Badge>
          <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Un tableau de bord adapté à votre{' '}
            <span className="gradient-text">rôle</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Que vous soyez CEO, Super Admin ou Employé, bénéficiez d'une vue personnalisée
            de vos données financières.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* CEO Dashboard - Thème clair (comme les captures) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl border bg-white dark:bg-[#1F2937] p-6 shadow-soft transition-all hover:shadow-medium hover:-translate-y-1"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#6D5DF6]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative z-10">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-xl bg-[#6D5DF6]/10 p-2 text-[#6D5DF6]">
                    <LayoutDashboard className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">CEO Dashboard</h3>
                </div>
                <Badge variant="success">Admin</Badge>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <Card className="border-none bg-[#F8FAFC] dark:bg-[#1F2937] shadow-none">
                    <CardContent className="p-3">
                      <p className="text-xs text-muted-foreground">Dépenses</p>
                      <p className="text-xl font-bold">3</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none bg-[#F8FAFC] dark:bg-[#1F2937] shadow-none">
                    <CardContent className="p-3">
                      <p className="text-xs text-muted-foreground">En attente</p>
                      <p className="text-xl font-bold text-[#F59E0B]">1</p>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Marketing</span>
                    <span className="font-medium">450/5 000 FCFA</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#6D5DF6]/20">
                    <div className="h-1.5 rounded-full bg-[#6D5DF6]" style={{ width: '9%' }} />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Communication</span>
                    <span className="font-medium">0/3 000 FCFA</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#8B5CF6]/20">
                    <div className="h-1.5 rounded-full bg-[#8B5CF6]" style={{ width: '0%' }} />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>RH</span>
                    <span className="font-medium">0/2 000 FCFA</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#00D4AA]/20">
                    <div className="h-1.5 rounded-full bg-[#00D4AA]" style={{ width: '0%' }} />
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>1 demande en attente de validation</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Employee Dashboard - Thème sombre (comme les captures) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl border bg-[#111827] p-6 shadow-soft transition-all hover:shadow-medium hover:-translate-y-1"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00D4AA]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative z-10 text-white">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-xl bg-[#00D4AA]/10 p-2 text-[#00D4AA]">
                    <Users className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-white">Employé Dashboard</h3>
                </div>
                <Badge variant="outline" className="border-white/20 text-white/70">Employé</Badge>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <Card className="border-none bg-white/5 shadow-none">
                    <CardContent className="p-3">
                      <p className="text-xs text-white/50">Total déclaré</p>
                      <p className="text-xl font-bold text-white">870 FCFA</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none bg-white/5 shadow-none">
                    <CardContent className="p-3">
                      <p className="text-xs text-white/50">En attente</p>
                      <p className="text-xl font-bold text-[#F59E0B]">1</p>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between rounded-lg bg-white/5 p-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-3 w-3 text-[#16C784]" />
                      <span className="text-sm">Campagne Facebook Ads</span>
                    </div>
                    <span className="text-sm font-semibold text-[#16C784]">Validée</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white/5 p-2">
                    <div className="flex items-center gap-2">
                      <Clock className="h-3 w-3 text-[#F59E0B]" />
                      <span className="text-sm">Impression flyers</span>
                    </div>
                    <span className="text-sm font-semibold text-[#F59E0B]">En attente</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white/5 p-2">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-3 w-3 text-[#EF4444]" />
                      <span className="text-sm">Formation équipe RH</span>
                    </div>
                    <span className="text-sm font-semibold text-[#EF4444]">Rejetée</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Super Admin Dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl border bg-card p-6 shadow-soft transition-all hover:shadow-medium hover:-translate-y-1"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#8B5CF6]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative z-10">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-xl bg-[#8B5CF6]/10 p-2 text-[#8B5CF6]">
                    <Eye className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">Super Admin</h3>
                </div>
                <Badge>Admin</Badge>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <Card className="border-none bg-muted/30 shadow-none">
                    <CardContent className="p-3">
                      <p className="text-xs text-muted-foreground">Entreprises</p>
                      <p className="text-xl font-bold">47</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none bg-muted/30 shadow-none">
                    <CardContent className="p-3">
                      <p className="text-xs text-muted-foreground">En attente</p>
                      <p className="text-xl font-bold text-[#6D5DF6]">12</p>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between rounded-lg bg-muted/30 p-2">
                    <span className="text-sm">Demandes à examiner</span>
                    <Badge variant="default" className="text-[10px]">5</Badge>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-muted/30 p-2">
                    <span className="text-sm">Entreprises actives</span>
                    <Badge variant="success" className="text-[10px]">42</Badge>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-muted/30 p-2">
                    <span className="text-sm">Dossiers en cours</span>
                    <Badge variant="outline" className="text-[10px]">3</Badge>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}