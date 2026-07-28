'use client'

import { Button } from '@/components/ui/button'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function ContactPage() {
  return (
    <>
      <section className="pt-20 pb-8 text-center">
        <h1 className="text-4xl font-bold md:text-5xl">
          <span className="gradient-text">Contactez</span> nous
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Une question ? Un projet ? N'hésitez pas à nous écrire, nous vous répondrons dans les plus brefs délais.
        </p>
      </section>

      <section className="px-4 py-12 md:py-16 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Formulaire */}
          <div className="rounded-2xl border bg-card p-8 shadow-soft">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-1">Nom complet</label>
                <input
                  type="text"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-[#6D5DF6] focus:outline-none focus:ring-2 focus:ring-[#6D5DF6]/20"
                  placeholder="Ives NGANKOU"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-[#6D5DF6] focus:outline-none focus:ring-2 focus:ring-[#6D5DF6]/20"
                  placeholder="ngankouives@gmail.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea
                  rows={4}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-[#6D5DF6] focus:outline-none focus:ring-2 focus:ring-[#6D5DF6]/20"
                  placeholder="Votre message..."
                />
              </div>
              <Button className="w-full gradient-bg text-white shadow-glow">
                Envoyer
              </Button>
            </form>
          </div>

          {/* Informations */}
          <div className="space-y-6">
            <div className="rounded-2xl border bg-card p-8 shadow-soft">
              <h3 className="text-xl font-semibold mb-6">Nos coordonnées</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 text-[#6D5DF6] mt-0.5" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">contact@financialhub.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 text-[#6D5DF6] mt-0.5" />
                  <div>
                    <p className="font-medium">Téléphone</p>
                    <p className="text-sm text-muted-foreground">+237 6 58 43 93 81</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-[#6D5DF6] mt-0.5" />
                  <div>
                    <p className="font-medium">Adresse</p>
                    <p className="text-sm text-muted-foreground">ENSPY, Yaounde, Cameroun</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}