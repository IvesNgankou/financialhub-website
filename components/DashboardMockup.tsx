const COLORS = ['#3D6485', '#2A4E6D', '#274C6A', '#16C784', '#F59E0B']

const lineData = [
  { name: 'Jan', value: 4000 },
  { name: 'Fév', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Avr', value: 2780 },
  { name: 'Mai', value: 6890 },
  { name: 'Juin', value: 8230 },
]

// Dans le graphique :
<Line type="monotone" dataKey="value" stroke="#3D6485" strokeWidth={2} dot={false} />