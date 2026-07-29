'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Building2, Check, ArrowLeft } from 'lucide-react';
import { LogoIcon } from '@/components/ui/LogoIcon';
import { WizardProgress } from '@/components/auth/WizardProgress';

type Profile = 'employe' | 'entreprise' | null;

export default function AuthChoicePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile>(null);

  const handleNext = () => {
    if (!profile) return;
    router.push(`/auth-choice/${profile}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0F172A]">
      {/* ✅ On retire WizardHeader pour intégrer le logo dans la carte */}

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          <div className="bg-white dark:bg-[#162233] rounded-2xl border border-[#D6DEE7] dark:border-[#334155] shadow-soft p-8">

            {/* ✅ Logo + Nom FinancialHub en en-tête */}
            <div className="flex items-center justify-center gap-3 text-2xl font-bold text-[#3D6485] dark:text-[#F8FAFC] mb-6">
              <LogoIcon size={40} />
              <span>FinancialHub</span>
            </div>

            <WizardProgress step={1} totalSteps={2} label="Votre profil" />

            <div className="text-center mb-8 mt-6">
              <h1 className="text-2xl font-bold text-[#111827] dark:text-[#F8FAFC]">
                Quelle solution de gestion de dépenses vous intéresse ?
              </h1>
              <p className="text-[#6B7280] dark:text-[#CBD5E1] mt-2">
                Dites-nous qui vous êtes pour vous orienter vers la bonne solution Financial Hub.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* Choix : Employé */}
              <button
                type="button"
                onClick={() => setProfile('employe')}
                className={`relative text-left p-6 rounded-xl border-2 transition-all ${
                  profile === 'employe'
                    ? 'border-[#3D6485] bg-[#3D6485]/5 shadow-medium dark:bg-[#3D6485]/10'
                    : 'border-[#D6DEE7] dark:border-[#334155] hover:border-[#3D6485]/50 hover:shadow-soft'
                }`}
              >
                {profile === 'employe' && (
                  <span className="absolute top-4 right-4 flex h-5 w-5 items-center justify-center rounded-full bg-[#3D6485] text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#3D6485]/10 text-[#3D6485] mb-4">
                  <User className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-[#111827] dark:text-[#F8FAFC]">Je suis un employé</h3>
                <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1] mt-1">
                  Mon entreprise utilise Financial Hub et je souhaite accéder à mon espace.
                </p>
              </button>

              {/* Choix : Entreprise */}
              <button
                type="button"
                onClick={() => setProfile('entreprise')}
                className={`relative text-left p-6 rounded-xl border-2 transition-all ${
                  profile === 'entreprise'
                    ? 'border-[#3D6485] bg-[#3D6485]/5 shadow-medium dark:bg-[#3D6485]/10'
                    : 'border-[#D6DEE7] dark:border-[#334155] hover:border-[#3D6485]/50 hover:shadow-soft'
                }`}
              >
                {profile === 'entreprise' && (
                  <span className="absolute top-4 right-4 flex h-5 w-5 items-center justify-center rounded-full bg-[#3D6485] text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#3D6485]/10 text-[#3D6485] mb-4">
                  <Building2 className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-[#111827] dark:text-[#F8FAFC]">Je suis une entreprise</h3>
                <p className="text-sm text-[#6B7280] dark:text-[#CBD5E1] mt-1">
                  Je souhaite équiper mon organisation avec Financial Hub.
                </p>
              </button>
            </div>

            {/* Boutons de navigation */}
            <div className="flex items-center justify-between gap-3 pt-6 border-t border-[#D6DEE7] dark:border-[#334155] mt-6">
              <button
                type="button"
                onClick={() => router.push('/')}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-[#D6DEE7] dark:border-[#334155] text-[#6B7280] dark:text-[#CBD5E1] hover:border-[#3D6485] hover:text-[#3D6485] hover:bg-[#3D6485]/5 transition-colors shadow-soft"
              >
                <ArrowLeft className="h-4 w-4" />
                Accueil
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={!profile}
                className={`flex items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-lg transition-colors shadow-soft ${
                  profile
                    ? 'bg-[#3D6485] text-white hover:bg-[#335776]'
                    : 'bg-[#D6DEE7] dark:bg-[#334155] text-[#6B7280] dark:text-[#CBD5E1] cursor-not-allowed'
                }`}
              >
                Suivant
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}