'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronDown, Search, Building2, Users, Wallet, Shield, 
  Bell, FileText, LayoutDashboard, CreditCard, Sparkles 
} from 'lucide-react'

// Structure des catégories de FAQ basée sur la documentation FinancialHub
const faqCategories = [
  {
    id: 'compte',
    icon: <Building2 className="h-5 w-5" />,
    label: 'Compte et inscription',
    questions: [
      {
        question: 'Comment créer mon entreprise sur FinancialHub ?',
        answer: 'Le processus est entièrement digitalisé en 4 étapes :\n\n1. Remplissez le formulaire public : entreprise, responsable, informations légales (RCCM, NIU), documents (CNI recto/verso, photo).\n2. Choisissez directement votre email et votre mot de passe.\n3. Un Super Administrateur examine votre dossier.\n4. Une fois approuvé, votre compte CEO est automatiquement créé et vous pouvez vous connecter immédiatement.\n\nAucune clé d\'activation ou email de confirmation n\'est nécessaire.'
      },
      {
        question: 'Puis-je créer un compte sans être CEO ?',
        answer: 'Oui. Un employé reçoit une invitation de son CEO avec un mot de passe temporaire. La première connexion redirige automatiquement vers un écran de changement de mot de passe obligatoire pour sécuriser le compte.'
      },
      {
        question: 'Que faire si je perds mon mot de passe ?',
        answer: 'Cliquez sur "Mot de passe oublié" sur la page de connexion pour recevoir un lien de réinitialisation par email. Le processus utilise Supabase Auth pour une récupération sécurisée.'
      },
      {
        question: 'Comment se passe l\'activation d\'une entreprise ?',
        answer: '1. Le futur CEO remplit un formulaire en 4 étapes.\n2. Les documents (CNI, photo) sont uploadés dans un bucket privé.\n3. Le Super Admin examine le dossier.\n4. Si approuvé, une Edge Function crée automatiquement le compte CEO et l\'entreprise.\n5. Le CEO se connecte immédiatement avec les identifiants choisis.'
      },
    ],
  },
  {
    id: 'depenses',
    icon: <CreditCard className="h-5 w-5" />,
    label: 'Gestion des dépenses',
    questions: [
      {
        question: 'Comment déclarer une dépense ?',
        answer: 'L\'employé soumet une dépense avec :\n• Titre et description\n• Montant (en FCFA)\n• Catégorie (Marketing, Communication, RH, etc.)\n• Date de la dépense\n• Reçu ou justificatif (photo)\n\nLa dépense est immédiatement enregistrée avec le statut "en attente" et une notification est envoyée au CEO.'
      },
      {
        question: 'Comment fonctionne le cycle de validation des dépenses ?',
        answer: '1. Déclaration : L\'employé soumet sa dépense (statut : en attente).\n2. Notification : Le CEO est notifié en temps réel.\n3. Validation : Le CEO examine et approuve ou rejette avec un motif.\n4. Feedback : L\'employé est notifié automatiquement du changement.\n5. Budget : Si validée, la dépense est prise en compte dans le budget de la catégorie.'
      },
      {
        question: 'Que faire si ma dépense est rejetée ?',
        answer: 'Vous recevrez une notification avec le motif du rejet. Vous pouvez modifier la dépense et la soumettre à nouveau pour validation.'
      },
      {
        question: 'Puis-je déclarer des dépenses en FCFA uniquement ?',
        answer: 'Oui, la devise par défaut est le FCFA, adaptée aux besoins des PME africaines. Toutes les statistiques et budgets sont exprimés en FCFA.'
      },
      {
        question: 'Comment consulter mes dépenses passées ?',
        answer: 'Vous avez accès à un historique complet de toutes vos transactions, avec possibilité de filtrage par période, catégorie et statut. Le CEO a une vue consolidée de toutes les dépenses de l\'entreprise.'
      },
    ],
  },
  {
    id: 'budgets',
    icon: <Wallet className="h-5 w-5" />,
    label: 'Budgets et suivi',
    questions: [
      {
        question: 'Comment créer un budget ?',
        answer: 'Le CEO crée des budgets par catégorie de dépense avec un montant alloué (ex : Marketing : 5 000 FCFA, Communication : 3 000 FCFA, RH : 2 000 FCFA).\n\nLe montant consommé est automatiquement calculé en fonction des dépenses validées, sans synchronisation manuelle.'
      },
      {
        question: 'Comment fonctionne le suivi budgétaire en temps réel ?',
        answer: 'Le budget affiché est toujours synchronisé grâce à une vue PostgreSQL (budgets_with_spent) qui calcule automatiquement le montant consommé. Dès qu\'une dépense est validée, le montant restant est mis à jour instantanément.'
      },
      {
        question: 'Y a-t-il des alertes de dépassement de budget ?',
        answer: 'Oui ! Une notification est automatiquement envoyée au CEO lorsque :\n• Le budget atteint 80 % de sa limite (alerte préventive)\n• Le budget atteint 100 % de sa limite (alerte critique)\n\nCes notifications sont générées côté serveur par des triggers PostgreSQL.'
      },
      {
        question: 'Puis-je modifier un budget existant ?',
        answer: 'Oui, le CEO peut modifier à tout moment le montant alloué d\'un budget. Les modifications sont tracées et les notifications sont envoyées aux parties prenantes.'
      },
    ],
  },
  {
    id: 'roles',
    icon: <Users className="h-5 w-5" />,
    label: 'Rôles et permissions',
    questions: [
      {
        question: 'Quels sont les différents rôles disponibles ?',
        answer: 'FinancialHub distingue trois rôles strictement cloisonnés :\n\n• Super Administrateur : Valide les demandes d\'inscription. N\'a accès à aucune donnée interne des entreprises.\n• CEO / Admin : Gère les employés, définit les budgets, valide ou rejette les dépenses.\n• Employé : Déclare ses dépenses, suit leur statut, télécharge ses reçus PDF.'
      },
      {
        question: 'Un CEO peut-il voir les dépenses d\'un autre CEO ?',
        answer: 'Non. L\'isolation multi-tenant garantit qu\'un CEO ne voit que les données de sa propre entreprise. Les politiques RLS (Row Level Security) de PostgreSQL bloquent tout accès aux données d\'autres entreprises.'
      },
      {
        question: 'Un employé peut-il valider des dépenses ?',
        answer: 'Non. La validation hiérarchique est réservée au CEO/Admin. L\'employé ne peut que déclarer et suivre ses propres dépenses.'
      },
    ],
  },
  {
    id: 'securite',
    icon: <Shield className="h-5 w-5" />,
    label: 'Sécurité et confidentialité',
    questions: [
      {
        question: 'Les données sont-elles sécurisées ?',
        answer: 'Absolument. FinancialHub repose sur une infrastructure robuste :\n\n• Authentification : Supabase Auth avec sessions JWT à durée limitée.\n• Isolation multi-tenant : Chaque entreprise a ses propres données, strictement isolées.\n• Row Level Security (RLS) : Des politiques PostgreSQL filtrent les données.\n• Edge Functions : Les opérations privilégiées utilisent la clé service_role.'
      },
      {
        question: 'Comment fonctionne le multi-tenant ?',
        answer: 'Toutes les tables critiques (companies, employees, budgets, expenses) référencent un company_id. Les politiques RLS filtrent automatiquement les données selon l\'entreprise de l\'utilisateur connecté, garantissant une isolation totale.'
      },
      {
        question: 'Qui a accès à mes données ?',
        answer: '• Le Super Admin n\'a accès qu\'aux dossiers d\'inscription et aux informations non sensibles des entreprises.\n• Le CEO a accès à toutes les données de son entreprise.\n• L\'employé n\'a accès qu\'à ses propres dépenses et notifications.'
      },
      {
        question: 'Comment sont stockés les documents ?',
        answer: '• Les documents d\'identité (CNI, photo) sont stockés dans un bucket privé, uploadables anonymement mais lisibles uniquement par le Super Admin.\n• Les avatars sont dans un bucket public en lecture, modifiable uniquement par leur propriétaire.'
      },
      {
        question: 'Les mots de passe sont-ils sécurisés ?',
        answer: 'Oui. Les mots de passe sont hachés par Supabase Auth (GoTrue) et jamais stockés en clair. Le mot de passe choisi lors de l\'inscription CEO est stocké temporairement dans une table sans policy de lecture et est supprimé immédiatement après la création du compte.'
      },
    ],
  },
  {
    id: 'notifications',
    icon: <Bell className="h-5 w-5" />,
    label: 'Notifications et temps réel',
    questions: [
      {
        question: 'Les notifications sont-elles en temps réel ?',
        answer: 'Oui ! Grâce à Supabase Realtime (WebSocket), toutes les notifications sont instantanées :\n• Nouvelle dépense soumise\n• Changement de statut (validée/rejetée)\n• Seuil de budget atteint (80 % ou 100 %)\n• Modification de profil employé'
      },
      {
        question: 'Comment sont générées les notifications ?',
        answer: 'Une décision d\'architecture importante : aucune notification n\'est créée depuis le client Flutter. Toutes sont générées par des triggers PostgreSQL sur les tables expenses et employees, garantissant leur cohérence et empêchant toute falsification.'
      },
      {
        question: 'Puis-je recevoir des notifications par email ?',
        answer: 'Actuellement, les notifications sont in-app uniquement. Des emails transactionnels sont prévus dans les perspectives d\'évolution.'
      },
    ],
  },
  {
    id: 'fonctionnalites',
    icon: <LayoutDashboard className="h-5 w-5" />,
    label: 'Fonctionnalités avancées',
    questions: [
      {
        question: 'Puis-je générer des reçus PDF ?',
        answer: 'Oui ! Chaque dépense validée peut être exportée en PDF avec :\n• Bandeau de couleur personnalisé\n• Montant mis en avant\n• QR code de vérification\n• Informations de l\'entreprise et de l\'employé'
      },
      {
        question: 'Qu\'est-ce qu\'un tableau de bord décisionnel ?',
        answer: 'C\'est une vue consolidée des indicateurs clés :\n• Dépenses totales (par statut)\n• Budgets actifs avec taux de consommation\n• Activité récente (validations, rejets)\n• Tendances sur 4 semaines\n\nLe CEO a une vue globale ; l\'employé voit ses propres statistiques.'
      },
      {
        question: 'Puis-je exporter des rapports ?',
        answer: 'Oui, des résumés de dépenses peuvent être exportés en CSV pour une analyse externe (comptabilité, audit, etc.).'
      },
      {
        question: 'L\'application est-elle disponible en français et anglais ?',
        answer: 'Oui ! L\'interface est entièrement traduisible dynamiquement avec un dictionnaire de correspondance. Le bouton de bascule de langue est accessible dans la barre supérieure.'
      },
      {
        question: 'FinancialHub dispose-t-il d\'un mode sombre ?',
        answer: 'Oui, un bouton de bascule permet de passer du thème clair au thème sombre, avec persistance de la préférence. Les écrans d\'authentification restent volontairement en thème clair pour une image de marque cohérente.'
      },
    ],
  },
  {
    id: 'technique',
    icon: <Sparkles className="h-5 w-5" />,
    label: 'Aspects techniques',
    questions: [
      {
        question: 'Sur quelles technologies repose FinancialHub ?',
        answer: '• Application : Flutter 3.22+ / Dart 3.4+\n• Gestion d\'état : Riverpod 2.x\n• Navigation : GoRouter 14.x\n• Backend : Supabase (PostgreSQL managé)\n• Authentification : Supabase Auth (GoTrue)\n• Temps réel : Supabase Realtime (WebSocket)\n• Fonctions serveur : Supabase Edge Functions (Deno/TypeScript)'
      },
      {
        question: 'Puis-je utiliser FinancialHub sur mobile ?',
        answer: 'Oui, l\'application est web-first mais compile nativement en iOS et Android grâce à Flutter. Une version mobile est prévue dans les perspectives d\'évolution.'
      },
      {
        question: 'L\'application est-elle adaptée aux PME africaines ?',
        answer: 'Absolument. FinancialHub a été conçu spécifiquement pour répondre aux besoins des PME camerounaises et africaines :\n• Devise en FCFA\n• Processus adaptés au contexte local\n• Onboarding sécurisé avec validation manuelle\n• Isolation multi-tenant stricte'
      },
      {
        question: 'Quelles sont les perspectives d\'évolution ?',
        answer: '• Traductions externalisées : Crowdin pour contributions collaboratives\n• Automatisations : n8n pour synchronisation avec outils tiers\n• Notifications email : Emails transactionnels pour événements critiques\n• Application mobile : Compilation native iOS/Android\n• Journal d\'audit : Traçabilité des actions sensibles'
      },
    ],
  },
]

export function FAQContent() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  // Filtrer les questions par recherche et catégorie
  const filteredCategories = faqCategories
    .filter(cat => !activeCategory || cat.id === activeCategory)
    .map(cat => ({
      ...cat,
      questions: cat.questions.filter(q =>
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter(cat => cat.questions.length > 0)

  // Compter le nombre total de questions
  const totalQuestions = faqCategories.reduce((acc, cat) => acc + cat.questions.length, 0)

  return (
    <section className="px-4 py-8 md:py-12">
      <div className="container mx-auto max-w-5xl">
        {/* Ligne unique : Toutes + Dropdown + Recherche */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-12">
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap w-full sm:w-auto">
            {/* Bouton "Toutes" - actif par défaut */}
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap shadow-soft ${
                !activeCategory
                  ? 'bg-[#3D6485] text-white hover:bg-[#335776]'
                  : 'bg-[#F8FAFC] dark:bg-[#162233] text-[#6B7280] dark:text-[#CBD5E1] hover:bg-[#3D6485]/10'
              }`}
            >
              Toutes ({totalQuestions})
            </button>

            {/* Menu déroulant stylé - sans l'option "Toutes les catégories" */}
            <div className="relative">
              <select
                value={activeCategory || ''}
                onChange={(e) => setActiveCategory(e.target.value || null)}
                className="appearance-none px-5 py-2 pr-10 rounded-full border-2 border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#162233] text-[#111827] dark:text-[#F8FAFC] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#3D6485] focus:border-transparent transition-all cursor-pointer min-w-[200px] hover:border-[#3D6485]/50"
              >
                <option value="">Sélectionner une catégorie</option>
                {faqCategories.map((cat) => (
                  <option key={cat.id} value={cat.id} className="py-2">
                    {cat.label} ({cat.questions.length})
                  </option>
                ))}
              </select>
              {/* Flèche personnalisée */}
              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[#6B7280] dark:text-[#CBD5E1]">
                <ChevronDown className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Barre de recherche */}
          <div className="relative w-full sm:w-64 md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280] dark:text-[#CBD5E1]" />
            <input
              type="text"
              placeholder="Rechercher une question..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full border-2 border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#162233] text-[#111827] dark:text-[#F8FAFC] placeholder-[#6B7280] dark:placeholder-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#3D6485] focus:border-transparent transition-all text-sm"
            />
          </div>
        </div>

        {/* Résultats de la recherche */}
        {searchTerm && (
          <div className="text-center mb-8 text-sm text-[#6B7280] dark:text-[#CBD5E1]">
            {filteredCategories.reduce((acc, cat) => acc + cat.questions.length, 0)} résultat(s) trouvé(s)
          </div>
        )}

        {/* Liste des FAQ */}
        {filteredCategories.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-[#6B7280] dark:text-[#CBD5E1]">Aucune question ne correspond à votre recherche.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredCategories.map((category) => {
              const startIndex = faqCategories
                .flatMap(c => c.questions)
                .indexOf(category.questions[0])

              return (
                <div key={category.id}>
                  <h2 className="flex items-center gap-3 text-2xl font-semibold mb-4 text-[#111827] dark:text-[#F8FAFC]">
                    <span className="text-[#3D6485]">{category.icon}</span>
                    {category.label}
                  </h2>
                  <div className="space-y-4">
                    {category.questions.map((faq, index) => {
                      const globalIndex = startIndex + index
                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="rounded-2xl border-2 border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#162233] shadow-soft hover:shadow-medium transition-all overflow-hidden"
                        >
                          <button
                            onClick={() => setOpenIndex(openIndex === globalIndex ? null : globalIndex)}
                            className="flex w-full items-center justify-between p-6 text-left hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B] transition-colors"
                            aria-expanded={openIndex === globalIndex}
                          >
                            <span className="font-medium text-[#111827] dark:text-[#F8FAFC] text-sm md:text-base">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`h-5 w-5 text-[#6B7280] dark:text-[#CBD5E1] transition-transform flex-shrink-0 ml-4 ${
                                openIndex === globalIndex ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          <AnimatePresence>
                            {openIndex === globalIndex && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                <div className="px-6 pb-6 text-[#6B7280] dark:text-[#CBD5E1] whitespace-pre-line text-sm leading-relaxed border-t-2 border-[#D6DEE7] dark:border-[#334155] pt-4">
                                  {faq.answer}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* CTA final */}
        <div className="mt-16 text-center p-8 rounded-2xl border-2 border-[#D6DEE7] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#162233]">
          <p className="text-[#6B7280] dark:text-[#CBD5E1]">
            Vous n'avez pas trouvé votre réponse ?
          </p>
          <button className="mt-4 px-6 py-3 bg-[#3D6485] text-white rounded-lg hover:bg-[#335776] transition-colors shadow-soft">
            Contacter notre équipe
          </button>
        </div>
      </div>
    </section>
  )
}