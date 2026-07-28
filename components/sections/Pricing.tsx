// 'use client'

// import { motion } from 'framer-motion'
// import { Button } from '@/components/ui/button'
// import { Badge } from '@/components/ui/badge'
// import { Check } from 'lucide-react'

// const plans = [
//   {
//     name: 'Starter',
//     price: 'Gratuit',
//     description: 'Pour les petites équipes qui débutent.',
//     features: ['Jusqu\'à 5 employés', 'Gestion des dépenses', '3 budgets', 'Rapports PDF', 'Support email'],
//     cta: 'Commencer',
//     popular: false,
//   },
//   {
//     name: 'Pro',
//     price: '4999 FCFA/mois',
//     description: 'Pour les équipes en croissance.',
//     features: ['Jusqu\'à 25 employés', 'Gestion des dépenses', 'Budgets illimités', 'Validation hiérarchique', 'Notifications en temps réel', 'Rapports PDF', 'Support prioritaire'],
//     cta: 'Essayer gratuitement',
//     popular: true,
//   },
//   {
//     name: 'Entreprise',
//     price: 'Sur devis',
//     description: 'Pour les grandes organisations.',
//     features: ['Employés illimités', 'Multi-entreprises', 'API dédiée', 'SLA personnalisé', 'Support dédié', 'Formation incluse'],
//     cta: 'Contacter',
//     popular: false,
//   },
// ]

// export function Pricing() {
//   return (
//     <section className="px-4 py-20 md:py-32 bg-[#F8FAFC] dark:bg-[#1F2937]">
//       <div className="container mx-auto max-w-7xl">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//           className="mx-auto max-w-3xl text-center"
//         >
//           <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl">
//             Des tarifs adaptés à votre{' '}
//             <span className="gradient-text">entreprise</span>
//           </h2>
//           <p className="mt-4 text-lg text-muted-foreground">
//             Choisissez le plan qui vous convient et commencez dès aujourd'hui.
//           </p>
//         </motion.div>

//         <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
//           {plans.map((plan, index) => (
//             <motion.div
//               key={plan.name}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//               viewport={{ once: true }}
//               className={`relative rounded-2xl border bg-card p-8 shadow-soft transition-all hover:shadow-medium ${
//                 plan.popular ? 'border-[#6D5DF6] ring-2 ring-[#6D5DF6]/20' : ''
//               }`}
//             >
//               {plan.popular && (
//                 <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#6D5DF6] text-white">
//                   Le plus populaire
//                 </Badge>
//               )}
//               <h3 className="text-2xl font-bold">{plan.name}</h3>
//               <p className="mt-2 text-muted-foreground">{plan.description}</p>
//               <p className="mt-4 text-4xl font-bold">{plan.price}</p>
//               <ul className="mt-6 space-y-3 text-sm">
//                 {plan.features.map((feature) => (
//                   <li key={feature} className="flex items-start gap-2">
//                     <Check className="h-4 w-4 text-[#16C784] mt-0.5 flex-shrink-0" />
//                     <span>{feature}</span>
//                   </li>
//                 ))}
//               </ul>
//               <Button
//                 className={`mt-8 w-full ${
//                   plan.popular
//                     ? 'gradient-bg text-white shadow-glow'
//                     : 'border border-[#6D5DF6] text-[#6D5DF6] hover:bg-[#6D5DF6]/10'
//                 }`}
//                 variant={plan.popular ? 'default' : 'outline'}
//               >
//                 {plan.cta}
//               </Button>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }