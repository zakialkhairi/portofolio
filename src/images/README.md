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
2. Isi alamat situs resminya di `stackLinks`, `projects.ts`.
3. Logo hitam polos perlu dibalik di mode gelap: tambahkan namanya ke `ICON_FIXES` di `stack-section.tsx`.

Item tanpa logo memakai ikon garis. Yang belum ada: SQL, Motion, ESP32, Playwright.

## Logo

`logo/new-logo-for-dark.png` dan `logo/new-logo-for-light.png` adalah berkas asli logo sekarang. Header dan gambar OG menggambarnya sebagai satu `path` SVG di `src/components/shell/logo.tsx`. `public/favicon-*.png` dan `public/favicon.ico` digambar dari bentuk yang sama. `logo/zk-*-new.png` dan `logo/personal-logo-*.png` adalah logo versi sebelumnya dan tidak dipakai. `logo/linkedin.png` tampil di baris tautan Overview (`src/components/shell/marks.tsx`).
