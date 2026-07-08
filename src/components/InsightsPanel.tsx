import { Box, Alert, AlertTitle, Stack } from '@mui/material'
import type { Insight } from '../utils/insightEngine'

export default function InsightsPanel({ insights }: { insights: Insight[] }) {
  if (insights.length === 0) return null

  return (
    <Box sx={{ mb: 3 }}>
      <Stack spacing={1.5}>
        {insights.map((insight) => (
          <Alert key={insight.id} severity={insight.type}>
            <AlertTitle>{insight.title}</AlertTitle>
            {insight.message}
          </Alert>
        ))}
      </Stack>
    </Box>
  )
}