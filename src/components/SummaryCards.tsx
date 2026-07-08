import { Box, Card, CardContent, Typography, Avatar, LinearProgress } from '@mui/material'
import GroupIcon from '@mui/icons-material/Group'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import FlagIcon from '@mui/icons-material/Flag'
import type { User, EforKaydi } from '../types'

const MONTHLY_TEAM_HOUR_TARGET = 160

export default function SummaryCards({ users, efor }: { users: User[]; efor: EforKaydi[] }) {
  const activeCount = users.filter((u) => u.status === 'active').length
  const totalHours = efor.reduce((sum, e) => sum + e.hours, 0)
  const progressPct = Math.min(100, Math.round((totalHours / MONTHLY_TEAM_HOUR_TARGET) * 100))

  const cards = [
    { label: 'Aktif Kullanıcı', value: activeCount, icon: <GroupIcon />, color: '#1976d2' },
    { label: 'Toplam Efor Saati', value: `${totalHours} sa`, icon: <AccessTimeIcon />, color: '#2e7d32' },
    { label: 'Aylık Hedef İlerlemesi', value: `%${progressPct}`, icon: <FlagIcon />, color: '#ed6c02', progress: progressPct },
  ]

  return (
    <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
      {cards.map((c) => (
        <Card key={c.label} sx={{ minWidth: 220, flex: 1 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: c.progress !== undefined ? 1 : 0 }}>
              <Avatar sx={{ bgcolor: c.color }}>{c.icon}</Avatar>
              <Box>
                <Typography variant="body2" color="text.secondary">{c.label}</Typography>
                <Typography variant="h6">{c.value}</Typography>
              </Box>
            </Box>
            {c.progress !== undefined && (
              <LinearProgress variant="determinate" value={c.progress} sx={{ height: 6, borderRadius: 3 }} />
            )}
          </CardContent>
        </Card>
      ))}
    </Box>
  )
}