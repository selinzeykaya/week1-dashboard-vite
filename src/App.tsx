import { useState, useMemo } from 'react'
import { Box, Toolbar, Typography, IconButton, ThemeProvider, createTheme, CssBaseline } from '@mui/material'
import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'
import Sidebar from './components/Sidebar'
import UsersGrid from './components/UsersGrid'
import EforGrid from './components/EforGrid'
import SummaryCards from './components/SummaryCards'
import ProjectChart from './components/ProjectChart'
import AddEforDialog from './components/AddEforDialog'
import InsightsPanel from './components/InsightsPanel'
import { generateInsights } from './utils/insightEngine'
import { useLocalStorage } from './hooks/useLocalStorage'
import { mockUsers, mockEfor } from './data/mockData'
import type { User, EforKaydi } from './types'

function App() {
  const [activeView, setActiveView] = useState('users')
  const [darkMode, setDarkMode] = useState(false)
  const [users, setUsers] = useLocalStorage<User[]>('users', mockUsers)
  const [efor, setEfor] = useLocalStorage<EforKaydi[]>('efor', mockEfor)

  const theme = useMemo(
    () => createTheme({ palette: { mode: darkMode ? 'dark' : 'light' } }),
    [darkMode]
  )

  const insights = useMemo(() => generateInsights(users, efor), [users, efor])

  const handleAddEfor = (kayit: EforKaydi) => {
    setEfor([...efor, kayit])
  }
  const handleToggleStatus = (id: number) => {
  setUsers(users.map((u) => (u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u)))
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex' }}>
        <Sidebar activeView={activeView} onSelect={setActiveView} />
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <Typography variant="h4">
              {activeView === 'users' ? 'Kullanıcılar' : 'Efor Kayıtları'}
            </Typography>
            <IconButton onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Toolbar>

          <InsightsPanel insights={insights} />
          <SummaryCards users={users} efor={efor} />
          <ProjectChart efor={efor} />

          {activeView === 'users' ? (
            <UsersGrid rows={users} onToggleStatus={handleToggleStatus} />
          ) : (
            <>
              <AddEforDialog onAdd={handleAddEfor} />
              <EforGrid rows={efor} />
            </>
          )}
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default App