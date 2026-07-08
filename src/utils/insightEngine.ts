import type { User, EforKaydi } from '../types'

export interface Insight {
  id: string
  type: 'success' | 'warning' | 'info'
  title: string
  message: string
}

const MONTHLY_TEAM_HOUR_TARGET = 160 // örnek ekip hedefi, gerçek değerle değiştirilebilir

export function generateInsights(users: User[], efor: EforKaydi[]): Insight[] {
  const insights: Insight[] = []

  // 1. Hedef bazlı ilerleme (TAKIM toplamı, kişi kişi kıyaslama yok)
  const totalHours = efor.reduce((sum, e) => sum + e.hours, 0)
  const progressPct = Math.min(100, Math.round((totalHours / MONTHLY_TEAM_HOUR_TARGET) * 100))
  insights.push({
    id: 'goal-progress',
    type: progressPct >= 100 ? 'success' : 'info',
    title: '🎯 Aylık Hedef İlerlemesi',
    message: `Takım, aylık ${MONTHLY_TEAM_HOUR_TARGET} saatlik hedefin %${progressPct}'ini tamamladı (${totalHours} sa).`,
  })

  // 2. Takım sağlığı - iş yükü dengesi (İSİMSİZ, sadece sayı)
  const hoursByPerson = efor.reduce<Record<string, number>>((acc, e) => {
    acc[e.employeeName] = (acc[e.employeeName] || 0) + e.hours
    return acc
  }, {})
  const values = Object.values(hoursByPerson)
  if (values.length > 1) {
    const avg = values.reduce((s, v) => s + v, 0) / values.length
    const overloadedCount = values.filter((v) => v > avg * 1.5).length
    const underloadedCount = values.filter((v) => v < avg * 0.5).length

    if (overloadedCount > 0 || underloadedCount > 0) {
      insights.push({
        id: 'team-balance',
        type: 'warning',
        title: '⚖️ İş Yükü Dengesi',
        message: `Ekipte ${overloadedCount} kişi ortalamanın belirgin üzerinde, ${underloadedCount} kişi belirgin altında saat girmiş. Genel dağılımı gözden geçirmek faydalı olabilir.`,
      })
    } else {
      insights.push({
        id: 'team-balance-ok',
        type: 'success',
        title: '⚖️ İş Yükü Dengesi',
        message: 'Ekip içindeki iş yükü dağılımı dengeli görünüyor.',
      })
    }
  }

  // 3. Pasif kullanıcı oranı (oransal, bireysel isim yok - sorun değildi zaten)
  const inactiveCount = users.filter((u) => u.status === 'inactive').length
  const inactiveRatio = inactiveCount / (users.length || 1)
  if (inactiveRatio > 0.2) {
    insights.push({
      id: 'inactive-ratio',
      type: 'warning',
      title: '👥 Pasif Kullanıcı Oranı Yüksek',
      message: `Kullanıcıların %${Math.round(inactiveRatio * 100)}'i pasif durumda. Ekip erişim listesini güncellemek gerekebilir.`,
    })
  }

  // 4. En aktif proje (proje bazlı - kişi kıyaslaması değil, sorun yok)
  const hoursByProject = efor.reduce<Record<string, number>>((acc, e) => {
    acc[e.projectName] = (acc[e.projectName] || 0) + e.hours
    return acc
  }, {})
  const topProject = Object.entries(hoursByProject).sort((a, b) => b[1] - a[1])[0]
  if (topProject) {
    insights.push({
      id: 'top-project',
      type: 'info',
      title: '📊 En Aktif Proje',
      message: `"${topProject[0]}" projesi bu dönem toplam ${topProject[1]} saat ile en yoğun proje oldu.`,
    })
  }

  return insights
}