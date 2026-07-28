// components/auth/WizardNav.tsx
'use client';

interface WizardNavProps {
  onPrevious?: () => void;
  nextType?: 'button' | 'submit';
  nextLabel?: string;
  nextDisabled?: boolean;
  nextLoading?: boolean;
  onNext?: () => void;
  onSubmit?: (e: React.FormEvent) => void;
}

export function WizardNav({
  onPrevious,
  nextType = 'button',
  nextLabel = 'Suivant',
  nextDisabled = false,
  nextLoading = false,
  onNext,
  onSubmit,
}: WizardNavProps) {
  return (
    <div className="flex items-center justify-between gap-3 pt-2">
      {onPrevious && (
        <button
          type="button"
          onClick={onPrevious}
          className="px-4 py-2 text-sm font-medium text-[#6B7280] dark:text-[#CBD5E1] hover:text-[#3D6485] transition-colors"
        >
          ← Précédent
        </button>
      )}
      {!onPrevious && <div />}

      {nextType === 'submit' ? (
        <button
          type="submit"
          onClick={onSubmit}
          disabled={nextDisabled || nextLoading}
          className="px-6 py-2 text-sm font-medium bg-[#3D6485] text-white rounded-lg hover:bg-[#335776] transition-colors shadow-soft disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {nextLoading ? 'Traitement...' : nextLabel}
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          disabled={nextDisabled || nextLoading}
          className="px-6 py-2 text-sm font-medium bg-[#3D6485] text-white rounded-lg hover:bg-[#335776] transition-colors shadow-soft disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {nextLoading ? 'Chargement...' : nextLabel}
        </button>
      )}
    </div>
  );
}
