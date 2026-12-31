# JS-Knowledge-Base

Repositori latihan dan *sandbox* untuk mendalami JavaScript, TypeScript, dan React secara bertahap—mulai dari fondasi bahasa hingga pengembangan mini-project.

**Live Demo:** [js-knowladge-base.vercel.app](https://js-knowladge-base.vercel.app/)

## Struktur Repositori

| Folder | Kategori | Deskripsi |
| :--- | :--- | :--- |
| `Exercise-01-Fundamental-Base` | Latihan dasar | Eksperimen dan latihan fondasi JavaScript. |
| `Exercise-02-React-Fundamental` | Latihan React | Latihan konsep inti React seperti komponen, props, state, dan alur data. |
| `Exercise-03-React-Advanced` | Latihan React lanjutan | Latihan pola React lanjutan, pengelolaan state, dan struktur aplikasi. |
| [`Mini-project-01-Scheduler`](./Mini-project-01-Scheduler) | Mini-project | Aplikasi penjadwalan berbasis javascript sederhana. |
| [`Mini-project-02-Ky-commerce`](./Mini-project-02-Ky-commerce/README.md) | Mini-project | Simulasi e-commerce frontend (katalog, keranjang, checkout, profil, Skeleton UI, dan Dark Mode) berbasis `localStorage`. |

## Tech Stack Utama

JavaScript · TypeScript · React · Vite · Tailwind CSS · React Router · Zod · Lucide React

## Cara Menjalankan Project

Setiap folder mini-project dan latihan dikelola sebagai project terpisah. Masuk ke folder yang ingin dijalankan terlebih dahulu (contoh: `Mini-project-02-Ky-commerce`):

```bash
# 1. Masuk ke folder project (ganti jika ingin menjalankan modul lain)
cd Mini-project-02-Ky-commerce

# 2. Install dependencies
npm install

# 3. Jalankan server development
npm run dev

# 4. Build untuk produksi
npm run build
```

## Alur Kerja & Konvensi

- **Branching:** Fitur dan perbaikan dikerjakan di *feature branch* terpisah (`feat/...`) sebelum digabung ke `main` melalui Pull Request.
- **Format commit:** Menggunakan prefix `exercise-phase:` diikuti ringkasan perubahan yang dikerjakan.
- **Dokumentasi per project:** Rincian fitur dan preview masing-masing mini-project diletakkan di `README.md` dalam foldernya sendiri.

## Catatan

Repositori ini difokuskan sebagai arsip pembelajaran dan eksperimen pribadi. Data transaksi atau akun pada mini-project hanya bersifat simulasi di sisi browser (`localStorage`).
