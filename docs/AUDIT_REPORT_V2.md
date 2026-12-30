# AUDIT_REPORT_V2.md: audit adversarial `v2.0-rc`

Fase R4A, 30 Des 2026. Target: `972ddd5`. Nomor baris temuan mengacu ke commit itu, kecuali ditulis "baru".

| Severity | Jumlah | Status |
|---|---|---|
| CRITICAL | 1 | terbuka, butuh tindakan pemilik |
| HIGH | 5 | 5 diperbaiki |
| MEDIUM | 4 | dicatat |
| LOW | 8 | dicatat |

**Arti severity**

- **CRITICAL:** data pribadi bocor, atau situs tidak bisa dipakai.
- **HIGH:** pengunjung kehilangan isi atau fungsi, deploy bisa gagal, atau syarat wajib di brief audit dilanggar. H-4 dan H-5 masuk lewat syarat brief. Dampak terukurnya kecil dan ditulis apa adanya.
- **MEDIUM:** pengalaman menurun, isi tetap bisa dipakai.
- **LOW:** kerapian, atau risiko kecil.

## CRITICAL

### C-1. Temuan privasi di luar kode situs (terbuka)

Detail disampaikan langsung ke pemilik dan sengaja tidak ditulis di repo publik ini. Tidak bisa diselesaikan dengan perubahan kode.

## HIGH

### H-1. Grafik GitHub kosong di HP selebar sekitar 370px ke bawah (diperbaiki)

`src/components/motion/heatmap-wave.tsx:21`

- **Gejala:** kotak grafik kosong selamanya di layar 320, 344, dan 360px. 360px adalah lebar Android yang umum.
- **Bukti:** 0 dari 52 kolom terlihat setelah grafik 2,5 detik di layar. Di 375px ke atas 52 dari 52. Audit R3 hanya memakai 390px, jadi lolos.
- **Sebab:** `viewport={{ amount: 0.5 }}` menghitung luas. Grafik selebar 673px di dalam kotak geser hanya terlihat 42 sampai 48% di layar itu, jadi ambang 50% tidak pernah tercapai.
- **Perbaikan:** ambang memakai margin vertikal 54px, setengah tinggi grafik. Waktu mulai animasi setara di semua lebar. Hasil: 52 dari 52 di enam lebar, 320 sampai 412px.

### H-2. Satu berkas JavaScript gagal dimuat, isi di bawah hero hilang (diperbaiki)

`src/components/motion/section-reveal.tsx:15`, `src/app/globals.css:204`

- **Gejala:** HTML server memulai semua section dengan `opacity: 0`. Pengaman yang ada hanya untuk JavaScript yang dimatikan, bukan yang gagal dimuat.
- **Bukti:** satu chunk diblokir, 28 dari 28 judul di `/` tidak terlihat. Semua chunk diblokir, hasilnya sama.
- **Perbaikan:** skrip boot di `src/app/layout.tsx:66` (baru) menampilkan semua isi jika tidak ada reveal yang aktif dalam 4 detik. Isi yang sudah tampil tidak disembunyikan lagi. Hasil: 0 dari 28 tersembunyi.
- **Animasi tetap jalan:** setelah 4,8 detik diam di hero, section bawah masih menunggu dan tetap beranimasi. Pindah dari halaman detail ke Home juga aman.

### H-3. Data kontribusi yang rusak menggagalkan build dan halaman (diperbaiki)

`src/components/sections/github-contributions.tsx:38`, `src/lib/github.ts:47`

- **Gejala:** mirror publik bisa mengirim HTTP 200 dengan data kurang. Kode hanya memeriksa bahwa daftar tidak kosong.
- **Bukti:** respons 100 hari membuat `next build` keluar dengan kode 1, `TypeError: Cannot read properties of undefined (reading 'date')`. Tanggal kosong menghasilkan HTTP 500. Level di luar 0 sampai 4 membuat 361 sel tanpa warna.
- **Perbaikan:** `lastWeeks` di `src/lib/contributions.ts:43` (baru) menolak kalender yang tidak lengkap atau rusak, lalu fallback yang sudah ada dipakai. Ada tes baru dengan enam bentuk data rusak. Data asli tetap lolos: 361 hari, total 118.

### H-4. React me-render ulang di sekitar 80% frame scroll (diperbaiki)

`src/components/motion/scroll-progress-bar.tsx:72,75`

- **Syarat brief:** progres scroll harus memakai `MotionValue`, bukan `useState`.
- **Bukti:** `setPercent` memicu 236 commit React dalam 294 frame. Di HP juga, padahal labelnya disembunyikan.
- **Perbaikan:** persen ditulis lewat `useTransform`. Commit turun menjadi 54, render `SectionTelemetry` dari 118 menjadi 19. Angka persen tetap benar.
- **Dampak nyata:** biaya CPU tidak berubah secara terukur (912 ms sebelum, 912 ms sesudah, CPU 4x lebih lambat). Penyebab beban sebenarnya ada di M-2.

### H-5. Link eksternal tanpa `rel` (diperbaiki)

`overview-section.tsx:51`, `github-contributions.tsx:53`, `projects-section.tsx:35,134`, `site-footer.tsx:22`, `projects/[slug]/page.tsx:64,70`

- **Syarat brief:** semua link eksternal memakai `rel="noopener noreferrer"`.
- **Bukti:** 0 dari 9 di `/`. Setelah perbaikan 28 dari 28 di tujuh halaman.
- **Dampak nyata:** kecil. Tidak ada `target="_blank"`, dan `Referrer-Policy` sudah membatasi referrer ke origin.
- **Sisa:** "Open GitHub" dan "Open LinkedIn" di palette memakai `location.assign`, bukan link, jadi tetap mengirim origin.

## MEDIUM

| ID | Lokasi | Temuan |
|---|---|---|
| M-1 | `src/lib/github.ts:88-90` | Gangguan API saat revalidasi menimpa grafik yang masih bagus dengan placeholder sampai revalidasi berikutnya (1 jam). Terbukti di salinan dengan revalidate 3 detik, lalu pulih sendiri. Setelah H-3, data rusak mengikuti jalur yang sama; dulu halaman lama bertahan. Saran: saat bukan build, lempar error supaya Next mempertahankan halaman terakhir. |
| M-2 | `scroll-progress-bar.tsx:28,57,73`, `hero-motion.tsx:14`, `timeline-track.tsx:11` | Pada CPU 4x lebih lambat, 47 sampai 73% frame scroll lebih lama dari 25 ms. Pada kecepatan penuh 0 sampai 2%. Fungsi JavaScript termahal adalah pengukuran `useScroll` di library Motion (`getComputedStyle` per event). Diukur di Chrome headless tanpa GPU. Saran: satu `useScroll` halaman yang dibagi, dan jangan pasang telemetry di HP. |
| M-3 | `src/components/motion/section-reveal.tsx:15` | Di 3G lambat, hero muncul sekitar 2 detik, tetapi isi berikutnya baru terbaca 5,6 detik (7,5 sebelum H-2). Teksnya sudah ada di HTML. |
| M-4 | `AGENTS.md:3` | Masih menyebut diri "single source of truth" untuk desain lama. Terbuka sejak audit pertama (M-7). |

## LOW

| ID | Lokasi | Temuan |
|---|---|---|
| L-1 | `src/components/shell/command-palette.tsx:123` | Pengguna Windows dan Linux melihat `⌘K`, bukan `Ctrl K`. |
| L-2 | `src/components/sections/github-contributions.tsx:35` | Kotak geser grafik tanpa `tabIndex`. axe `scrollable-region-focusable` di 390px. Chrome memberi fokus otomatis, Safari belum diuji. |
| L-3 | `src/components/sections/github-contributions.tsx:44` | Mode kontras tinggi Windows membuat semua sel satu warna. Ringkasan teks tetap ada. |
| L-4 | `next.config.ts:3` | Belum ada Content-Security-Policy. Risiko kecil: situs statis tanpa input pengguna. |
| L-5 | `src/lib/github.ts:1` | Tanpa `import "server-only"`. Token aman sekarang, tetapi impor dari komponen client tidak akan menggagalkan build. |
| L-6 | `src/data/content.test.mjs:10` | Penjaga nomor telepon hanya memindai `src/`, tidak `docs/`, `components/`, atau PDF di `public/`. |
| L-7 | `public/images/`, `.commandcode/` | Gambar yang tidak dipakai kode tetap bisa diunduh, termasuk foto profil penuh. Dua screenshot halaman error ikut ter-commit. |
| L-8 | `src/app/globals.css:88` | Detektor impeccable: easing memantul (`1.4`). Hanya dipakai untuk geser hover 2px, dibiarkan karena bagian dari estetika. |

## Hasil per sumbu

| Sumbu | Cek | Hasil |
|---|---|---|
| 1. Overflow dan garis | 6 halaman, lebar 320 sampai 1440px, DPR 1 sampai 3, scrollbar Windows asli ditampilkan | 0 overflow (36/36), 0 teks terpotong, 0 tabrakan header |
| | Garis dobel dibaca dari piksel, 390 dan 1280px, DPR 1, 1.25, 1.5, 3 | 0 garis dobel (30/30) |
| 2. Hydration | Mode dev, 29 kasus: 4 kombinasi zona waktu, bahasa, tema, dan reduced motion, plus deep link dan navigasi client | 0 peringatan hydration |
| 3. Fetcher | 13 mode gagal: 429, HTML, kosong, rate limit GraphQL, body macet, dua sumber macet | Fallback bekerja. Paling lama sekitar 8 detik, dua kali batas 4 detik. H-3 ditemukan di sini |
| | Build dengan token kanari | 0 kebocoran di `.next/static` dan HTML |
| 4. Privasi | Nomor telepon, NPM, kredensial, sisa teks referensi di `src/` dan `public/`, teks PDF CV | Bersih. Lihat juga C-1 |
| 5. Aksesibilitas | axe WCAG 2.2 AA setelah semua section tampil, 6 halaman dan palette, gelap dan terang | 0 pelanggaran. Hanya L-2 dengan menu mobile terbuka |
| | Palette: `Tab` dan `Shift+Tab` terkurung, `Esc` dan `Ctrl+K` menutup, fokus kembali ke pemicu | Lolos |
| | Semua kontrol bernama, urutan heading, 28 sampai 31 titik `Tab` | Lolos |
| | Reduced motion | Hero diam, tidak ada geseran tersisa, smooth scroll mati |
| 6. Motion | Hitung commit React dan profil CPU saat scroll | H-4 diperbaiki, M-2 terbuka |
| 7. Build | `tsc`, `lint`, `test` (9), `build`, `pnpm audit --prod` | Lolos, 0 kerentanan |
| Lighthouse lokal | `/` mobile dan desktop | Performance 99 dan 100, kategori lain 100, CLS 0 |

**Tidak diuji:** Safari dan Firefox, HP asli, screen reader, `GITHUB_TOKEN` asli, dan Lighthouse di URL live.
