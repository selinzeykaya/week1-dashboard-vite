import type { User, EforKaydi } from '../types'

export const mockUsers: User[] = [
  { id: 1, name: 'Ahmet Yılmaz', email: 'ahmet@conforcus.com', role: 'Developer', department: 'SAP Development', status: 'active', lastActive: '2026-07-08' },
  { id: 2, name: 'Elif Demir', email: 'elif@conforcus.com', role: 'PM', department: 'Proje Yönetimi', status: 'active', lastActive: '2026-07-08' },
  { id: 3, name: 'Can Öztürk', email: 'can@conforcus.com', role: 'Designer', department: 'UX/UI', status: 'inactive', lastActive: '2026-05-14' },
  { id: 4, name: 'Zeynep Kaya', email: 'zeynep@conforcus.com', role: 'Intern', department: 'SAP Development', status: 'active', lastActive: '2026-07-08' },
  { id: 5, name: 'Mert Aydın', email: 'mert@conforcus.com', role: 'QA', department: 'Kalite Güvence', status: 'active', lastActive: '2026-07-07' },
  { id: 6, name: 'Selin Arslan', email: 'selin@conforcus.com', role: 'Developer', department: 'SAP Development', status: 'inactive', lastActive: '2026-04-02' },
]

export const mockEfor: EforKaydi[] = [
  { id: 1, projectName: 'SAP Fiori Migrasyonu', employeeName: 'Ahmet Yılmaz', hours: 6, date: '2026-07-01' },
  { id: 2, projectName: 'Müşteri Portalı Yenileme', employeeName: 'Elif Demir', hours: 4, date: '2026-07-01' },
  { id: 3, projectName: 'SAP Fiori Migrasyonu', employeeName: 'Can Öztürk', hours: 8, date: '2026-07-02' },
  { id: 4, projectName: 'İç Süreç Otomasyonu', employeeName: 'Zeynep Kaya', hours: 3, date: '2026-07-02' },
  { id: 5, projectName: 'Müşteri Portalı Yenileme', employeeName: 'Mert Aydın', hours: 5, date: '2026-07-03' },
]