# Mengganti gambar proyek dan sertifikat

Semua `.svg` di sini adalah placeholder. Situs menandainya sebagai "Placeholder drawing" sampai diganti.

1. Simpan gambar asli (`.webp` atau `.png`, rasio 16:10, minimal 1280 x 800) ke `projects/` atau `certificates/`.
2. Pakai nama yang sama dengan placeholder, misalnya `projects/lintara.webp`.
3. Di `src/data/media.ts`, ubah ekstensi pada baris `import`, misalnya `lintara.svg` menjadi `lintara.webp`.
4. Hapus `.svg` lama, lalu jalankan `pnpm test && pnpm build`. Label placeholder hilang sendiri.
5. Sebelum commit, tutup data pribadi di gambar: nomor telepon, NPM, email orang lain, dan nomor sertifikat.
