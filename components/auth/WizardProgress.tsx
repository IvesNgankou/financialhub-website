'use client';

interface WizardProgressProps {
  step: number;
  totalSteps: number;
  label: string;
}

export function WizardProgress({ step, totalSteps, label }: WizardProgressProps) {
  const percent = Math.round((step / totalSteps) * 100);

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-[#6B7280]">
          Étape {step} sur {totalSteps}
        </span>
        <span className="text-xs font-medium text-[#3D6485]">{label}</span>
      </div>
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#D6DEE7]/60">
        <div
          className="h-full bg-[#3D6485] transition-all duration-300 rounded-full"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
