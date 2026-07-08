import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import { Box } from '@mui/material'
import type { EforKaydi } from '../types'

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'projectName', headerName: 'Proje', width: 150 },
  { field: 'employeeName', headerName: 'Çalışan', width: 180 },
  { field: 'hours', headerName: 'Saat', width: 100, type: 'number' },
  { field: 'date', headerName: 'Tarih', width: 130 },
]

export default function EforGrid({ rows }: { rows: EforKaydi[] }) {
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