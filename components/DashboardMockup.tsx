'use client'

import { LineChart, Line, ResponsiveContainer } from 'recharts'

const lineData = [
  { name: 'Jan', value: 4000 },
  { name: 'Fév', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Avr', value: 2780 },
  { name: 'Mai', value: 6890 },
  { name: 'Juin', value: 8230 },
]

export function DashboardMockup() {
  return (
    <div className="w-full h-40">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={lineData}>
          <Line type="monotone" dataKey="value" stroke="#3D6485" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
