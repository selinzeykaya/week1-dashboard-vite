import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Card, CardContent, Typography } from '@mui/material'
import type { EforKaydi } from '../types'

export default function ProjectChart({ efor }: { efor: EforKaydi[] }) {
  const grouped = efor.reduce<Record<string, number>>((acc, e) => {
    acc[e.projectName] = (acc[e.projectName] || 0) + e.hours
    return acc
  }, {})
  const chartData = Object.entries(grouped).map(([name, hours]) => ({ name, hours }))

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2 }}>Proje Bazında Saat Dağılımı</Typography>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="hours" fill="#1976d2" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}