# AUDIT_REPORT_FINAL.md: audit akhir sebelum v2.2.0

Fase P3, 30 Desember 2026. Yang diuji: `v2.1-rc` (`ada0bac`), lalu build produksi lokal setelah perbaikan di bawah.

**Batas:** audit ini dikerjakan oleh agen yang juga menulis kode P1 dan P2. Hasilnya berasal dari uji, tetapi ini bukan audit pihak kedua. Safari di perangkat Apple, HP fisik, dan screen reader belum pernah diuji.

| Severity | Temuan baru | Status |
|---|---|---|
| CRITICAL | 0 | |
| HIGH | 1 | diperbaiki |
| MEDIUM | 2 | 1 diperbaiki, 1 menunggu pemilik |
| LOW | 5 | 3 diperbaiki, 2 dicatat |

Temuan lama yang masih terbuka ada di bagian akhir.

## Temuan baru

### FH-1 (HIGH, diperbaiki). Case study NTD memuat klaim yang tidak terbukti

Halaman `/projects/ntd` menyebut pengujian end-to-end dengan Playwright dan proyek yang selesai tepat jadwal. Kode proyek tidak memuat test Playwright. Yang ada adalah Jest dan Supertest. Untuk portofolio, klaim yang bisa dibantah saat wawancara adalah cacat serius.

Halaman ditulis ulang dari kode dan laporan proyek. Angka di halaman berasal dari menjalankan suite backend itu sendiri: 322 test di 27 berkas lulus, cakupan baris 92,5%.

Lintara dan Finpro Kemjar juga dicocokkan dengan kodenya. Kalimat yang tidak bisa dibuktikan dihapus atau dilunakkan. Kode sumber ESP32 tidak ditemukan, jadi isinya tidak diubah dan tidak ditambah angka.

### FM-1 (MEDIUM, diperbaiki). Semua halaman mengaku sebagai halaman utama saat dibagikan

`src/app/layout.tsx` mengisi `og:url` dengan alamat halaman utama, dan setiap halaman mewarisinya. Layanan seperti LinkedIn memakai `og:url` sebagai alamat asli, sehingga tautan ke `/projects/ntd` dapat dihitung sebagai tautan ke `/`. Nilainya sekarang `"./"`, yang diterjemahkan Next.js menjadi alamat tiap halaman.

### FM-2 (MEDIUM, menunggu pemilik). CV PDF masih memuat proyek yang sudah dihapus

`public/Muhammad_Zaki_Al_Khairi_CV_EN.pdf` masih mencantumkan Applytics, dan belum mencantumkan Lintara maupun Finpro Kemjar. Tautan CV ada di halaman utama, `/llms.txt`, dan `/index.md`. Perlu PDF baru dari pemilik.

### FL-1 (LOW, diperbaiki). `/llms.txt` tanpa baris jurusan

Baris `Computer Engineering, Universitas Indonesia` hanya ada di `/index.md`. Sekarang ada di keduanya, dari sumber yang sama (`siteConfig.studies`).

### FL-2 (LOW, diperbaiki). Nilai mata kuliah di `docs/CONTENT_BRIEF.md`

Satu baris nilai mata kuliah dihapus. Baris itu tidak pernah tampil di situs.

### FL-3 (LOW, dicatat). Deskripsi satu technical note terlalu panjang

`/notes/esp32-dual-core-freertos-solar-bms` memakai deskripsi 227 karakter, sehingga mesin pencari kemungkinan memotongnya.

### FL-4 (LOW, diperbaiki). `/favicon.ico` menjawab 404

Chrome kadang meminta `/favicon.ico` saat berpindah halaman, walau ikon lain sudah diatur: 13 dari 36 percobaan. Berkas itu tidak ada sejak favicon gelap dan terang dipasang, sehingga konsol mencatat 404. Sekarang ada `public/favicon.ico` dari ikon gelap, yang terbaca di tab terang maupun gelap.

### FL-5 (LOW, dicatat). Halaman bergeser 16px di belakang File Explorer pada WebKit

Bila folder diklik dalam setengah detik setelah scroll, saat animasi masuknya belum selesai, fokus otomatis ke jendela explorer menggeser halaman di belakangnya 16px. Setelah jendela ditutup, halaman kembali ke posisi semula: 18 dari 18 percobaan. Chrome tidak terpengaruh.

## Hasil pemeriksaan

| Yang diminta | Cara uji | Hasil |
|---|---|---|
| Overflow horizontal | 52 kombinasi rute, lebar, dan tema di Chrome Windows dengan scrollbar klasik, plus 4 case study di 390px dan 1280px | 0 |
| | WebKit dan Firefox | 58/58 dan 58/58 |
| Hydration mismatch | 29 kasus di build development: zona waktu, bahasa, tema tersimpan, reduced motion, tautan langsung ke folder, pindah halaman | 0 galat, 0 overlay |
| `LiveClockWIB` | 12 pemuatan di WebKit | jam muncul 0,6 sampai 0,7 detik setelah `load`, tanpa galat |
| `Esc` antara `⌘K` dan File Explorer | 44 pemeriksaan: urutan tutup, fokus kembali, hash URL | 44/44 |
| `rel="noopener noreferrer"` | semua tautan `http` di 8 halaman dan halaman 404 | semua punya |
| Tautan rusak | 9 alamat internal dan 5 alamat luar dibuka | semua 200. LinkedIn tidak diuji karena menolak permintaan otomatis |
| Sisa `Applytics`, `Jetpack Joyride`, `Linux Systems C Suite` | HTML semua halaman, `/llms.txt`, `/index.md`, `/sitemap.xml` | 0. Lihat FM-2 untuk PDF |
| Nomor telepon, NPM, kalimat nilai | keluaran yang sama, JSON-LD, dan teks PDF CV | 0 |
| Metadata | canonical, `og:url`, deskripsi, satu `h1`, JSON-LD `Person` tanpa `telephone`, di 8 halaman | lengkap |
| Struktur case study | urutan cover, metadata, empat bagian, tabel, dan pager di 4 halaman | sesuai brief |
| File Explorer | 110 pemeriksaan | 110/110 |
| Header, hero, Contact, motion | 250 pemeriksaan | 250/250 |

Sebutan lama masih ada di berkas yang tidak ikut situs: `AGENTS.md`, `components/`, dan dokumen audit lama. Satu-satunya nama pihak lain di `src/` adalah tautan repo tim LAB-02, yang sudah disetujui pemilik.

### Lighthouse, build produksi lokal

| Halaman | Performance | Accessibility | Best Practices | SEO | CLS |
|---|---|---|---|---|---|
| `/` mobile | 97 | 100 | 100 | 100 | 0 |
| `/projects/ntd` mobile | 96 | 100 | 100 | 100 | 0 |
| `/` desktop | 100 | 100 | 100 | 100 | 0 |
| `/projects/ntd` desktop | 100 | 100 | 100 | 100 | 0 |

### Logo di OG image, header, dan favicon

Logo digambar sebagai satu `path` SVG, bukan PNG. Bentuknya ditelusuri dari `zk-light-new.png`, versi heksagon terisi yang dipilih pemilik. Tumpang tindih dengan PNG asli 99,1% pada 1024px. Sisanya adalah piksel tepi yang dihaluskan. Logo header dan kedua favicon digambar dari `path` yang sama.

## Temuan lama yang masih terbuka

Rinciannya di `docs/AUDIT_REPORT_V2.md`.

- **C-1:** di luar kode situs, butuh tindakan pemilik.
- **M-1:** gangguan API GitHub dapat menimpa grafik kontribusi yang masih bagus sampai satu jam.
- **M-2:** pada CPU 4x lebih lambat, sebagian frame scroll terlewat.
- **M-3:** di 3G lambat, isi di bawah hero baru terbaca setelah beberapa detik.
- **M-4:** `AGENTS.md` masih menggambarkan desain lama.
- **M-5:** tiga sertifikat berlabel `Verified` tanpa tautan bukti.
- **L-1 sampai L-8, L-10 sampai L-13, L-16:** kerapian dan risiko kecil.

Sudah selesai di fase sebelumnya: H-1 sampai H-9, M-6, L-9, L-14, L-15.
