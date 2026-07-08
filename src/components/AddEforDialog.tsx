import { useState } from 'react'
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Stack } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import type { EforKaydi } from '../types'

type Props = {
  onAdd: (kayit: EforKaydi) => void
}

export default function AddEforDialog({ onAdd }: Props) {
  const [open, setOpen] = useState(false)
  const [projectName, setProjectName] = useState('')
  const [employeeName, setEmployeeName] = useState('')
  const [hours, setHours] = useState('')
  const [date, setDate] = useState('')

  const handleSubmit = () => {
    if (!projectName || !employeeName || !hours || !date) return
    onAdd({
      id: Date.now(),
      projectName,
      employeeName,
      hours: Number(hours),
      date,
    })
    setProjectName('')
    setEmployeeName('')
    setHours('')
    setDate('')
    setOpen(false)
  }

  return (
    <>
      <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)} sx={{ mb: 2 }}>
        Yeni Efor Kaydı
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Yeni Efor Kaydı Ekle</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Proje Adı" value={projectName} onChange={(e) => setProjectName(e.target.value)} fullWidth />
            <TextField label="Çalışan Adı" value={employeeName} onChange={(e) => setEmployeeName(e.target.value)} fullWidth />
            <TextField label="Saat" type="number" value={hours} onChange={(e) => setHours(e.target.value)} fullWidth />
            <TextField label="Tarih" type="date" value={date} onChange={(e) => setDate(e.target.value)} slotProps={{ inputLabel: { shrink: true } }} fullWidth />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>İptal</Button>
          <Button variant="contained" onClick={handleSubmit}>Kaydet</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}