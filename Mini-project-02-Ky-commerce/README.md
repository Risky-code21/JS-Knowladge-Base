# Ky Commerce

Mini-project aplikasi e-commerce berbasis React dan TypeScript untuk latihan pengembangan frontend. Seluruh proses autentikasi, keranjang, dan transaksi berjalan sebagai simulasi menggunakan `localStorage`.

![Preview Ky Commerce](./docs/preview.webp)

## Fitur Utama

- **Katalog & Detail Produk** — Daftar produk, filter kategori, galeri gambar, dan rekomendasi produk terkait.
- **Keranjang Belanja** — Tambah produk, ubah kuantitas, hapus item, dan kosongkan keranjang.
- **Checkout & Riwayat Pesanan** — Form checkout dengan validasi, ringkasan konfirmasi, filter status, dan detail pesanan.
- **Autentikasi & Profil** — Simulasi login, edit data profil, logout, dan reset data demo.
- **Skeleton UI** — Placeholder loading saat halaman sedang menyiapkan data.
- **Dark Mode** — Pilihan tema terang dan gelap yang tersimpan di browser.

## Tech Stack

React · TypeScript · Vite · Tailwind CSS · React Router · Zod · Lucide React

## Cara Menjalankan

```bash
# 1. Install dependencies
npm install

# 2. Jalankan server development
npm run dev

# 3. Build untuk produksi
npm run build
```

## Catatan

Seluruh data akun, keranjang, dan riwayat pesanan disimpan secara lokal di browser (`localStorage`) dan hanya digunakan untuk simulasi pembelajaran.
