# Gambar situs

Semua gambar dipasang lewat `src/data/media.ts`.

## Mengganti placeholder proyek

`.svg` di `projects/` adalah placeholder. Situs menandainya sebagai "Placeholder drawing" sampai diganti.

1. Simpan gambar asli (`.webp` atau `.png`, rasio 16:10, minimal 1280 x 800) ke `projects/`.
2. Ubah nama berkas pada baris `import` di `src/data/media.ts`.
3. Hapus `.svg` lama, lalu jalankan `pnpm test && pnpm build`. Label placeholder hilang sendiri.
4. Sebelum commit, tutup data pribadi di gambar: nomor telepon, NPM, email orang lain, dan nomor sertifikat.

## Menambah ikon stack

1. Simpan logo persegi ke `stacks/`, lalu daftarkan di `STACK_ICONS` dengan nama yang sama persis dengan item di `projects.ts`.
2. Logo hitam polos perlu dibalik di mode gelap: tambahkan namanya ke `ICON_FIXES` di `stack-section.tsx`.

Item tanpa logo memakai ikon garis. Yang belum ada: SQL, Motion, Drizzle ORM, ESP32, Playwright, T3 Code.

## Logo

`logo/personal-logo-*.png` adalah berkas asli. `logo/zk-*.png` dan `public/favicon-*.png` dipotong dari sana tanpa ruang kosong.
