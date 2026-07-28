import { MdAccountBalanceWallet } from 'react-icons/md';

interface LogoIconProps {
  /** Taille du badge en pixels (largeur = hauteur) */
  size?: number;
  className?: string;
}

/**
 * Badge du logo FinancialHub : icône "portefeuille" (react-icons/md)
 * sur un fond bleu marine arrondi.
 */
export function LogoIcon({ size = 32, className = '' }: LogoIconProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg bg-[#2A4E6D] text-white shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <MdAccountBalanceWallet style={{ width: size * 0.58, height: size * 0.58 }} />
    </span>
  );
}
