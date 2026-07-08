import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar } from '@mui/material'
import PeopleIcon from '@mui/icons-material/People'
import AssessmentIcon from '@mui/icons-material/Assessment'

const drawerWidth = 240

const navItems = [
  { key: 'users', label: 'Kullanıcılar', icon: <PeopleIcon /> },
  { key: 'efor', label: 'Efor Kayıtları', icon: <AssessmentIcon /> },
]

type SidebarProps = {
  activeView: string
  onSelect: (view: string) => void
}

export default function Sidebar({ activeView, onSelect }: SidebarProps) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
      }}
    >
      <Toolbar />
      <List>
        {navItems.map((item) => (
          <ListItemButton
            key={item.key}
            selected={activeView === item.key}
            onClick={() => onSelect(item.key)}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  )
}