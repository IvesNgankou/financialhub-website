'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, ChevronRight, ArrowLeft  } from 'lucide-react';
import { LogoIcon } from '@/components/ui/LogoIcon';

const TAILLE_OPTIONS = [
  {
    id: '1-9',
    label: '1 à 9 employés',
    description: 'Gérez les dépenses de votre petite équipe',
  },
  {
    id: '10-50',
    label: '10 à 50 employés',
    description: 'Optimisez la gestion financière de votre PME',
  },
  {
    id: '50+',
    label: '50+ employés',
    description: 'Solution complète pour les grandes entreprises',
  },
];

const APP_SIGNUP_URL =
  process.env.NEXT_PUBLIC_APP_SIGNUP_URL || 'https://app.financialhub.com/register';

export default function AuthChoiceEntreprisePage() {
  const router = useRouter();
  const [selectedTaille, setSelectedTaille] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelectedTaille(id);
  };

  const handleNext = () => {
    if (!selectedTaille) return;
    // Le formulaire complet (nom, RCCM, NIU, documents...) se trouve déjà
    // dans l'application, à l'écran "S'inscrire". On y redirige directement
    // en transmettant la taille choisie.
    window.location.href = `${APP_SIGNUP_URL}?taille=${selectedTaille}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0F172A]">
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-[#162233] rounded-2xl border border-[#D6DEE7] dark:border-[#334155] shadow-soft p-8">

            {/* Logo */}
            <div className="flex items-center justify-center gap-3 text-2xl font-bold text-[#3D6485] dark:text-[#F8FAFC] mb-6">
              <LogoIcon size={40} />
              <span>FinancialHub</span>
            </div>

            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-[#111827] dark:text-[#F8FAFC]">
                Créer un compte entreprise
              </h1>
              <p className="text-[#6B7280] dark:text-[#CBD5E1] mt-1 text-sm">
                Sélectionnez la taille de votre entreprise pour commencer
              </p>
            </div>

            <div className="space-y-3">
              {TAILLE_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all group ${
                    selectedTaille === option.id
                      ? 'border-[#3D6485] bg-[#3D6485]/5 dark:bg-[#3D6485]/10 shadow-soft'
                      : 'border-[#D6DEE7] dark:border-[#334155] hover:border-[#3D6485]/50 hover:bg-[#F8FAFC] dark:hover:bg-[#1F2937]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${
                      selectedTaille === option.id
                        ? 'bg-[#3D6485] text-white'
                        : 'bg-[#3D6485]/10 text-[#3D6485] group-hover:bg-[#3D6485] group-hover:text-white'
                    }`}>
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-[#111827] dark:text-[#F8FAFC]">
                        {option.label}
                      </p>
                      <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1]">
                        {option.description}
                      </p>
                    </div>
                    {selectedTaille === option.id && (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#16C784]">
                        <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-lg bg-[#F8FAFC] dark:bg-[#1F2937] border border-[#D6DEE7] dark:border-[#334155]">
              <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1]">
                <span className="font-medium text-[#111827] dark:text-[#F8FAFC]">Prochaine étape, dans l'application :</span>
                <br />
                Vous devrez fournir quelques informations pour créer votre compte :
              </p>
              <ul className="mt-2 text-xs text-[#6B7280] dark:text-[#CBD5E1] space-y-1 list-disc list-inside">
                <li>Nom de l'entreprise</li>
                <li>Email professionnel</li>
                <li>RCCM et NIU</li>
                <li>Documents d'identité du responsable</li>
              </ul>
            </div>

            {/* Boutons de navigation */}
            <div className="flex items-center justify-between gap-3 pt-6 border-t border-[#D6DEE7] dark:border-[#334155] mt-6">
              <button
                type="button"
                onClick={() => router.push('/auth-choice')}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-[#D6DEE7] dark:border-[#334155] text-[#6B7280] dark:text-[#CBD5E1] hover:border-[#3D6485] hover:text-[#3D6485] hover:bg-[#3D6485]/5 transition-colors shadow-soft"
              >
                <ArrowLeft className="h-4 w-4" />
                Précédent
              </button>
              <button
                onClick={handleNext}
                disabled={!selectedTaille}
                className={`flex items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-lg transition-colors shadow-soft ${
                  selectedTaille
                    ? 'bg-[#3D6485] text-white hover:bg-[#335776]'
                    : 'bg-[#D6DEE7] dark:bg-[#334155] text-[#6B7280] dark:text-[#CBD5E1] cursor-not-allowed'
                }`}
              >
                Suivant
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}