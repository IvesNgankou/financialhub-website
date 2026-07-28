'use client';

import Link from 'next/link';
import { LogoIcon } from '@/components/shared/Logo';

export function WizardHeader() {
  return (
    <header className="w-full border-b border-[#D6DEE7] bg-white/90 backdrop-blur-md">
      <div className="max-w-3xl mx-auto px-4 py-4 flex items-center">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-[#3D6485]">
          <LogoIcon size={32} />
          <span>Financial Hub</span>
        </Link>
      </div>
    </header>
  );
}
