export interface User {
  id: number
  name: string
  email: string
  role: string
  status: 'active' | 'inactive'
}

export interface EforKaydi {
  id: number
  projectName: string
  employeeName: string
  hours: number
  date: string
}