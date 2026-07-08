# Local-Only Management Dashboard

Conforcus stajı Hafta 1 mini projesi — sidebar tabanlı bir yönetim paneli. Backend olmadan, tarayıcının `localStorage` özelliğini kullanarak kalıcı veri yönetimi simüle eder.

## 🎯 Amaç

Bu proje, gerçek **Efor** (React + Vite) ve **Decode** (Next.js) capstone projelerinde kullanılacak temel pattern'leri (layout mimarisi, state yönetimi, veri tablosu) düşük riskli, bağımsız bir ortamda pratik etmek için tasarlandı.

## ✨ Özellikler

- **Sidebar + Content Layout** — sabit sol navigasyon, dinamik içerik alanı
- **Kalıcı State Yönetimi** — `localStorage` tabanlı custom hook, sayfa yenilense de veri korunur
- **MUI DataGrid** — filtreleme, arama, sayfalama içeren veri tabloları
- **Kural Tabanlı İçgörü Motoru** — veriye göre dinamik olarak üretilen, anonimleştirilmiş takım analizleri
- **Hedef Bazlı İlerleme** — takım toplamı üzerinden hedef takibi (bireysel sıralama yok)
- **CRUD İşlemleri** — yeni efor kaydı ekleme, kullanıcı durumu değiştirme
- **Dark Mode** — MUI ThemeProvider ile tema desteği

## 🛠️ Teknoloji Yığını

- React 18 + TypeScript
- Vite
- MUI (Material UI) + MUI X DataGrid
- Recharts

## 🚀 Kurulum

\`\`\`bash
npm install
npm run dev
\`\`\`

Tarayıcıda `http://localhost:5173` adresini aç.

## 📁 Proje Yapısı

\`\`\`
src/
  components/     → UI bileşenleri (Sidebar, DataGrid'ler, kartlar, dialoglar)
  hooks/          → useLocalStorage custom hook
  utils/          → insight engine (kural tabanlı analiz mantığı)
  data/           → sahte/örnek veri
  types.ts        → TypeScript interface tanımları
\`\`\`

## 💡 Tasarım Kararları

Bu projede bilinçli olarak **bireysel performans sıralaması (leaderboard) kullanılmadı**. Doğrulanamayan bir metriği (girilen saat) halka açık şekilde sıralamak hem manipülasyona açık hem de yanlış davranışları teşvik edebilir. Bunun yerine:

- Takım verileri **anonimleştirilerek** sunulur (örn. "1 kişi ortalamanın üzerinde" — kim olduğu belirtilmez)
- İlerleme, bireyler arası değil, **takım hedefine karşı** ölçülür

## 📌 Not

Bu proje **local-only**'dir — gerçek bir backend/veritabanı bağlantısı yoktur, tüm veri tarayıcının `localStorage`'ında tutulur. Gerçek Efor sistemi (raw MySQL) ve Decode sistemi (FastAPI + Prisma), curriculum'un ilerleyen haftalarında ayrı olarak inşa edilecektir.

---

**Geliştirici:** Zeynep Kaya · Conforcus Yazılım Stajı — Hafta 1