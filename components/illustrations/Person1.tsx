export function Person1() {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      {/* Corps, tête, bras, graphique */}
      <circle cx="100" cy="60" r="30" fill="#6D5DF6" opacity="0.2" />
      <circle cx="100" cy="60" r="20" fill="#6D5DF6" opacity="0.5" />
      <rect x="80" y="90" width="40" height="60" rx="10" fill="#6D5DF6" opacity="0.3" />
      {/* Ajoutez des éléments de graphique */}
      <rect x="60" y="160" width="20" height="30" fill="#6D5DF6" rx="4" />
      <rect x="90" y="140" width="20" height="50" fill="#8B5CF6" rx="4" />
      <rect x="120" y="150" width="20" height="40" fill="#00D4AA" rx="4" />
      <circle cx="100" cy="30" r="4" fill="#6D5DF6" />
    </svg>
  )
}