import type { Metadata } from 'next';
import '../[locale]/globals.css';

export const metadata: Metadata = {
  title: 'Choisissez votre solution — Financial Hub',
  description: 'Sélectionnez la solution Financial Hub adaptée à votre profil.',
};

export default function AuthChoiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-[#F8FAFC] text-[#111827]">
        {children}
      </body>
    </html>
  );
}
