import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import { Box, Chip, Switch, Tooltip } from '@mui/material'
import type { User } from '../types'

const roleColors: Record<string, 'primary' | 'secondary' | 'success' | 'warning' | 'default'> = {
  Developer: 'primary',
  PM: 'secondary',
  Designer: 'warning',
  QA: 'success',
  Intern: 'default',
}

type Props = {
  rows: User[]
  onToggleStatus: (id: number) => void
}

export default function UsersGrid({ rows, onToggleStatus }: Props) {
  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 60 },
    { field: 'name', headerName: 'İsim', width: 160 },
    { field: 'email', headerName: 'Email', width: 210 },
    {
      field: 'role',
      headerName: 'Rol',
      width: 120,
      renderCell: (params) => (
        <Chip label={params.value} color={roleColors[params.value] || 'default'} size="small" />
      ),
    },
    { field: 'department', headerName: 'Departman', width: 160 },
    { field: 'lastActive', headerName: 'Son Aktif', width: 120 },
    {
      field: 'status',
      headerName: 'Durum',
      width: 110,
      renderCell: (params) => (
        <Chip
          label={params.value === 'active' ? 'Aktif' : 'Pasif'}
          color={params.value === 'active' ? 'success' : 'default'}
          size="small"
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'İşlem',
      width: 100,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Tooltip title={params.row.status === 'active' ? 'Pasife al' : 'Aktife al'}>
          <Switch
            checked={params.row.status === 'active'}
            onChange={() => onToggleStatus(params.row.id)}
            size="small"
          />
        </Tooltip>
      ),
    },
  ]

  return (
    <Box sx={{ height: 500, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        showToolbar
        initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
        pageSizeOptions={[5, 10]}
      />
    </Box>
  )
}