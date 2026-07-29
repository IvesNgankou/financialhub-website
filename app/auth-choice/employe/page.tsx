'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, ArrowLeft, ChevronRight } from 'lucide-react';
import { LogoIcon } from '@/components/ui/LogoIcon';
import { WizardProgress } from '@/components/auth/WizardProgress';

const APP_LOGIN_URL = process.env.NEXT_PUBLIC_APP_LOGIN_URL || 'https://app.financialhub.com/login'
export default function AuthChoiceEmployePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    entrepriseCode: '',
    email: '',
    password: '',
  });

  const isValid =
    form.entrepriseCode.trim() !== '' &&
    form.email.trim() !== '' &&
    form.password.trim() !== '';

  const handleChange =
    (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);

    const params = new URLSearchParams({
      profile: 'employe',
      entreprise: form.entrepriseCode,
      email: form.email,
    });

    window.location.href = `${APP_LOGIN_URL}?${params.toString()}`;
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

            <WizardProgress step={2} totalSteps={2} label="Accès employé" />

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#3D6485]/10 text-[#3D6485] mt-4 mb-4">
              <User className="h-6 w-6" />
            </div>

            <h1 className="text-2xl font-bold text-[#111827] dark:text-[#F8FAFC]">Connexion employé</h1>
            <p className="text-[#6B7280] dark:text-[#CBD5E1] mt-2 mb-6">
              Connectez-vous avec les informations fournies par votre employeur.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                  Code entreprise
                </label>
                <input
                  type="text"
                  value={form.entrepriseCode}
                  onChange={handleChange('entrepriseCode')}
                  placeholder="Ex : FH-2456"
                  className="mt-1 w-full px-4 py-2 rounded-lg border border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-[#111827] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#3D6485] focus:border-transparent transition-all"
                  required
                />
                <p className="text-xs text-[#6B7280] dark:text-[#CBD5E1] mt-1">
                  Ce code vous a été communiqué par votre employeur.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                  Email professionnel
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="prenom.nom@entreprise.com"
                  className="mt-1 w-full px-4 py-2 rounded-lg border border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-[#111827] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#3D6485] focus:border-transparent transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">
                  Mot de passe
                </label>
                <input
                  type="password"
                  value={form.password}
                  onChange={handleChange('password')}
                  placeholder="••••••••"
                  className="mt-1 w-full px-4 py-2 rounded-lg border border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-[#111827] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#3D6485] focus:border-transparent transition-all"
                  required
                />
                <p className="text-xs text-[#6B7280] dark:text-[#CBD5E1] mt-1">
                  Le mot de passe initial fourni par votre employeur.
                </p>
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
                  type="submit"
                  disabled={!isValid || loading}
                  className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium bg-[#3D6485] text-white rounded-lg hover:bg-[#335776] transition-colors shadow-soft disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Chargement...' : 'Accéder à l\'application'}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}