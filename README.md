# Young Explorers Network (YEN)

Young Explorers Network adalah platform komunitas pelajar untuk menemukan dan menyelesaikan misi, mengumpulkan poin serta stempel digital, dan berkolaborasi dalam tim lintas sekolah.

## Fitur

- Beranda berbentuk satu halaman dengan section **Learning beyond boundaries**, daftar misi, papan tim, dan informasi YEN.
- Misi dengan kategori Technology, Language, dan Leadership. Setiap misi menampilkan tingkat kesulitan, poin, estimasi waktu, dan lokasi.
- Paspor digital yang menampilkan profil penjelajah, poin, progres per kategori, dan koleksi stempel.
- Papan tim dengan poin dan opsi untuk bergabung dengan tim.
- Dashboard mentor untuk melihat ringkasan progres dan menambahkan misi.
- Bahasa Indonesia dan Inggris, navigasi yang menyesuaikan ukuran layar, serta perpindahan halus ke section beranda.
- Preferensi bahasa dan progres disimpan di browser. Aplikasi menampilkan pemberitahuan saat perangkat sedang offline.

## Tampilan dan navigasi

Beranda memakai latar gelap bernuansa netral, permukaan kartu abu-abu, dan animasi garis putih pada hero. Kartu PixelCard digunakan pada bagian **Learning beyond boundaries**. Navbar mengambang menyediakan tautan ke section beranda, halaman paspor, dan dashboard mentor; di layar kecil navigasi tersedia melalui menu samping.

Section utama beranda:

1. Hero
2. Learning beyond boundaries
3. Daftar misi
4. Papan tim
5. Tentang YEN
6. Ungkapan harian dan misi pilihan

## Teknologi

- React 19 dan TypeScript
- Vite
- React Router
- Tailwind CSS
- `react-scroll` untuk navigasi halus
- `framer-motion` dan `motion` untuk animasi
- Lucide React untuk ikon

## Menjalankan secara lokal

Gunakan Node.js dan npm, lalu jalankan:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal.

## Perintah proyek

```bash
npm run dev      # Menjalankan server pengembangan
npm run build    # Memeriksa TypeScript dan membuat build produksi
npm run preview  # Menyajikan hasil build secara lokal
npm run lint     # Menjalankan Oxlint
```

## Rute

| Alamat | Isi |
| --- | --- |
| `/` | Beranda dan seluruh section utama |
| `/#missions` | Section daftar misi |
| `/#teams` | Section papan tim |
| `/#about` | Section tentang YEN |
| `/missions` | Mengarahkan ke section daftar misi |
| `/missions/:id` | Detail misi |
| `/passport` | Paspor dan koleksi stempel penjelajah |
| `/mentor` | Dashboard mentor dan formulir penambahan misi |

## Struktur kode

- `src/components/` — komponen tampilan yang dapat digunakan ulang
- `src/context/` — state bersama, bahasa, dan penyimpanan lokal
- `src/data/` — konten demo dan terjemahan
- `src/pages/` — halaman beranda, paspor, mentor, dan detail misi
- `src/types/` — tipe data TypeScript

## Penyimpanan data

Data profil, misi, tim, dan bahasa saat ini menggunakan state aplikasi serta `localStorage` di browser. Aplikasi belum menggunakan layanan backend bersama atau autentikasi multi-pengguna; data yang tersimpan berlaku pada browser/perangkat tersebut.
