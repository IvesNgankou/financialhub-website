'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulation de connexion - redirige vers l'accueil
    router.push('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-[#0F172A] px-4 py-16">
      <div className="max-w-md w-full bg-white dark:bg-[#162233] rounded-2xl shadow-soft p-8 border border-[#D6DEE7] dark:border-[#334155]">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#111827] dark:text-[#F8FAFC]">Connexion</h2>
          <p className="text-[#6B7280] dark:text-[#CBD5E1] mt-2">Accédez à votre espace FinancialHub</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full px-4 py-2 rounded-lg border border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-[#111827] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#3D6485] focus:border-transparent transition-all"
              placeholder="exemple@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#111827] dark:text-[#F8FAFC]">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full px-4 py-2 rounded-lg border border-[#D6DEE7] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-[#111827] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#3D6485] focus:border-transparent transition-all"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-[#3D6485] text-white rounded-lg hover:bg-[#335776] transition-colors shadow-soft"
          >
            Se connecter
          </button>
        </form>

        <p className="text-center text-sm text-[#6B7280] dark:text-[#CBD5E1] mt-4">
          Pas encore de compte ?{' '}
          <a href="#" className="text-[#3D6485] hover:underline">S'inscrire</a>
        </p>
      </div>
    </div>
  )
}