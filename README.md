# Explorer Passport — Young Explorers Network (YEN)

Aplikasi web progresif berbasis gamifikasi paspor digital untuk komunitas pelajar penjelajah (SMA/SMK/MA dan International High School) usia 15–18 tahun. Dibuat untuk kompetisi **Web Design and Development Competition — IDN International Festival 2026** dengan tema utama _Young Innovators, Global Explorers_.

## 🎯 Visi Singkat

Explorer Passport memungkinkan pelajar membuat profil penjelajah, memilih misi berdasarkan minat, menyelesaikan langkah tantangan, mengumpulkan stempel digital unik beserta poin, mempelajari ungkapan lintas bahasa, serta berkolaborasi dalam tim lintas sekolah untuk menaiki papan peringkat.

## 🧩 Tiga Sub-Tema (Terpadu Secara Seimbang)

| Sub-Tema       | Implementasi                                                                                                                                  |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Technology** | SPA React + TypeScript + Vite, mobile-first, offline-first via `localStorage`, cepat di jaringan lambat, aksesibilitas web (WCAG AA).         |
| **Language**   | Antarmuka dwibahasa instan (Bahasa Indonesia ↔ English), seluruh UI & konten misi, Kartu Ungkapan Harian lintas budaya dengan Text-to-Speech. |
| **Leadership** | Stempel paspor, misi aksi sosial kepemimpinan, kolaborasi tim lintas sekolah, Dashboard Pengurus/Mentor YEN.                                  |

## 🛠️ Tech Stack

- **React 18+** + **TypeScript** (`.tsx`, strict)
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **React Router DOM v6** (routing)
- **Framer Motion** (animasi)
- **Lucide React** (ikonset)
- **canvas-confetti** (selebrasi stempel)
- **Web Speech API** (ucapan frasa, tanpa backend)

## ⚛️ React Bits (`reactbits.dev`)

Komponen bergaya React Bits diimplementasikan mandiri di `src/components/reactbits/` menggunakan `framer-motion` + Tailwind CSS:

- **Squares** — latar belakang grid interaktif halus (Hero)
- **BlurText** — animasi kemunculan teks judul (Hero & nama pemilik paspor)
- **SpotlightCard** — kartu misi dengan sorotan cahaya mengikuti kursor
- **TiltedCard** — kartu sampul paspor dengan efek kemiringan 3D
- **CountUp** — animasi penghitung angka (poin, stempel, skor tim)
- **Dock** — navigasi mengambang (floating dock) mobile

## 📁 Struktur Direktori

```text
src/
├── components/
│   ├── layout/          # Navbar, Footer, OfflineBanner
│   ├── reactbits/       # Squares, BlurText, SpotlightCard, TiltedCard, CountUp, Dock
│   ├── passport/        # DigitalPassportCard, StampBadge, CategoryProgress
│   ├── missions/        # MissionCard, MissionFilter, DailyPhraseWidget
│   └── onboarding/      # ProfileSetupModal
├── context/
│   └── ExplorerContext.tsx   # Global state & localStorage sync
├── data/
│   ├── mockData.ts      # 9 misi, daily phrases, teams
│   └── translations.ts  # Kamus UI ID & EN
├── pages/
│   ├── HomePage.tsx
│   ├── MissionsPage.tsx
│   ├── MissionDetailPage.tsx
│   ├── PassportPage.tsx
│   ├── TeamsPage.tsx
│   ├── AboutPage.tsx
│   └── MentorDashboardPage.tsx
├── types/
│   └── index.ts         # TypeScript interfaces (strict)
├── App.tsx
└── main.tsx
```

## 🚀 Cara Menjalankan Secara Lokal

### Prasyarat

- Node.js (v18+ disarankan)
- npm

### Langkah-langkah

```bash
# 1. Masuk ke direktori proyek
cd YEN

# 2. Install dependensi
npm install

# 3. Jalankan development server
npm run dev

# 4. Buka http://localhost:5173
```

### Build untuk produksi

```bash
npm run build
```

Output akan dihasilkan di folder `dist/`.

## 🧪 Fitur Utama

1. **Onboarding cepat** — buat profil, dapatkan nomor paspor unik (`YEN-2026-XXXX`), pilih tim awal.
2. **Daftar Misi (`/missions`)** — minimal 9 misi (Technology, Language, Leadership) dengan search, filter kategori, kesulitan, dan status.
3. **Detail Misi (`/missions/:id`)** — checklist langkah interaktif, catatan refleksi, tombol tandai selesai & klaim stempel.
4. **Paspor Saya (`/passport`)** — kartu paspor 3D (TiltedCard), total poin (CountUp), progress bar kategori, koleksi stempel (terkunci vs terbuka).
5. **Papan Tim (`/teams`)** — klasemen tim lintas sekolah, fitur gabung tim, komposisi sekolah & negara anggota.
6. **Tentang YEN (`/about`)** — profil komunitas & penjelasan sinergi tiga sub-tema.
7. **Dashboard Pengurus (`/mentor`)** — statistik keaktifan, distribusi misi, form tambah misi baru disimpan ke `localStorage`.
8. **Dwibahasa** — tombol pengubah bahasa ID ↔ EN di Navbar, seluruh teks berubah instan tanpa reload.
9. **Kartu Ungkapan Harian** — flip/carousel kartu ungkapan lintas budaya dengan TTS (Web Speech API) dan penanda sudah dipelajari (+15 poin).
10. **Offline support** — indikator online/offline, semua data disimpan di `localStorage`, tanpa gambar eksternal berat.

## 🎨 Design System

- **Background utama:** Slate 50 (`#F8FAFC`)
- **Primary Navy:** Slate 900 (`#0F172A`) & Blue 900 (`#1E3A8A`)
- **Accent Gold/Amber:** Amber 600 (`#D97706`) & Amber 500 (`#F59E0B`)
- **Kategori:** Technology (Sky), Language (Emerald), Leadership (Violet)
- **Tipografi:** Plus Jakarta Sans / Space Grotesk (headings), Inter (body), JetBrains Mono (metadata paspor)

## ♿ Aksesibilitas

- Semua tombol & language toggle memiliki `aria-label`
- Navigasi keyboard (`Tab`, `Enter`, `Escape`)
- Fokus indikator visible (`:focus-visible`)
- Hormati `prefers-reduced-motion`
- Kontras warna memenuhi WCAG AA

## 📄 Lisensi

Dibuat untuk kompetisi IDN International Festival 2026.
