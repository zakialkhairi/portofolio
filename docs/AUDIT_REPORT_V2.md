# AUDIT_REPORT_V2.md: audit adversarial

Fase R4A, 30 Des 2026. Tiga putaran:

- **Putaran 1** menguji `972ddd5`, sebelum folder dan file explorer ada. Temuan H-1 sampai H-5.
- **Putaran 2** menguji `ac49909`, saat folder dan file explorer baru ada. Temuan H-6 sampai H-9, M-5, dan L-9 sampai L-13.
- **Putaran 3** menguji `f6a99f1`, dengan Education akordeon dan motion baru. Isi `src/` sama dengan situs live (`33de8f5`). Temuan M-6 dan L-14 sampai L-16. Tidak ada CRITICAL atau HIGH baru di kode, jadi putaran ini tidak mengubah `src/`.

**Batas putaran 3:** auditnya dikerjakan oleh agen yang juga menulis Education, motion, dan tooltip itu. Hasilnya diambil dari uji, tetapi ini bukan audit pihak kedua.

Nomor baris mengacu ke commit yang diuji pada putaran itu, kecuali ditulis "baru".

| Severity | Jumlah | Status |
|---|---|---|
| CRITICAL | 1 | terbuka, butuh tindakan pemilik |
| HIGH | 9 | 9 diperbaiki, 4 di antaranya pada putaran 2 |
| MEDIUM | 6 | dicatat |
| LOW | 16 | dicatat |

**Arti severity**

- **CRITICAL:** data pribadi bocor, atau situs tidak bisa dipakai.
- **HIGH:** pengunjung kehilangan isi atau fungsi, deploy bisa gagal, atau syarat wajib di brief audit dilanggar.
- **MEDIUM:** pengalaman menurun, isi tetap bisa dipakai.
- **LOW:** kerapian, atau risiko kecil.

## CRITICAL

### C-1. Temuan privasi di luar kode situs (terbuka)

Detail disampaikan langsung ke pemilik dan sengaja tidak ditulis di repo publik ini. Tidak bisa diselesaikan dengan perubahan kode. Dicek ulang di putaran 2 dan 3: masih terbuka.

## HIGH, putaran 2

### H-6. Menutup explorer bisa melempar pengunjung keluar dari Home (diperbaiki)

`src/components/explorer/folder-link.tsx:34-37`, `src/components/explorer/portfolio-explorer.tsx:278-282`

- **Gejala:** klik ganda pada × atau `portfolio` membuka halaman sebelum Home. Untuk pengunjung yang datang dari LinkedIn atau Google, itu berarti keluar dari situs. Hal yang sama terjadi saat `Esc` ditekan setelah reload, atau setelah membuka `Live demo` lalu menekan Back.
- **Bukti:** riwayat `/projects`, `/`, folder. Tiga alur itu berakhir di `/projects`, bukan `/`.
- **Sebab:** `history.back()` baru terjadi beberapa saat kemudian. Sampai saat itu hash masih ada, jadi panggilan kedua mundur satu langkah lagi. Setelah reload, Chrome tidak mengizinkan `cancel` dibatalkan, sehingga satu `Esc` memicu `cancel` dan `close`, yaitu dua panggilan.
- **Perbaikan:** `closeFolder` mengabaikan panggilan lain selama langkah mundur belum selesai (baru, baris 35-46). Semua alur kini berakhir di `/`.

### H-7. Klik ganda membuka item yang salah (diperbaiki)

`src/components/explorer/explorer-views.tsx:94-95,153-154`, `src/components/explorer/portfolio-explorer.tsx:284`

- **Gejala:** klik pertama membuka preview dan menggeser daftar. Klik kedua lalu mengenai item lain atau tombol di preview.
- **Bukti:**
  - `Icons` 1280px: klik ganda `Applytics` membuka `Accessibility-Based Multimodal Route Processing`, dan `Linux Systems C Suite` membuka `Applytics`.
  - `Details` 1024px: 5 dari 9 baris mengenai baris di atasnya.
  - 768px: preview menutupi daftar. `16-Channel Bitonic Sorting Network` membuka repo GitHub, bukan halaman proyek.
  - Klik ganda pada kartu folder, gerakan yang wajar untuk sebuah folder, memilih `Applytics` atau langsung membuka case study itu.
- **Perbaikan:** klik pertama yang menentukan item, bukan posisi klik kedua. Klik kedua dari luar jendela diabaikan (`onClickCapture`, baru). Hasil: 72 dari 72 klik ganda membuka item yang dipilih, di dua tampilan dan empat lebar.

### H-8. Nama proyek menabrak kolom Status di tablet dan HP lanskap (diperbaiki)

`src/components/explorer/explorer-views.tsx:49-50`

- **Gejala:** pada lebar sekitar 820 sampai 900px, kolom `Name` hanya 36 sampai 98px. Nama terpotong per kata dan bertumpuk dengan label status.
- **Bukti:** 834px (iPad Pro 11 potret) dan 844px (iPhone lanskap): 8 dari 9 nama bertumpuk. Uji overflow lama tidak menangkapnya, karena tidak ada kotak yang keluar dari jendela.
- **Perbaikan:** kolom `Type` dan `Stack` muncul mulai lebar daftar 896px, bukan 768px. Di bawahnya isinya tetap ada di baris kedua. Hasil: 0 tumpukan di 14 lebar yang diukur, dengan `Name` paling sempit 162px. Tampilan 1024px ke atas tidak berubah.

### H-9. Daftar explorer hilang pada zoom 400% (diperbaiki)

`src/components/explorer/portfolio-explorer.tsx:135,215`

- **Gejala:** bilah atas dan bawah memakai seluruh tinggi jendela. Sertifikat hanya ada di explorer, jadi pengguna dengan penglihatan rendah tidak bisa membacanya. Ini melanggar WCAG 2.2 AA 1.4.10 (Reflow).
- **Bukti:** ruang untuk baris 1px pada 1280x1024 dengan zoom 400%, dan 41px pada 1366x768 dengan zoom 300%.
- **Perbaikan:** daftar minimal 176px, dan jendela yang lebih pendek dari 512px bisa digulir seluruhnya. Hasil: ruang baris 140px. Jendela biasa tidak berubah.

## HIGH, putaran 1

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
| M-1 | `src/lib/github.ts:88-90` | Gangguan API saat revalidasi menimpa grafik yang masih bagus dengan placeholder sampai revalidasi berikutnya (1 jam). Terbukti di salinan dengan revalidate 3 detik, lalu pulih sendiri. Setelah H-3, data rusak mengikuti jalur yang sama; dulu halaman lama bertahan. Saran: saat bukan build, lempar error supaya Next mempertahankan halaman terakhir. Putaran 2: terulang dengan respons 429, dan pulih setelah API kembali. |
| M-2 | `scroll-progress-bar.tsx:28,57,73`, `hero-motion.tsx:14`, `timeline-track.tsx:11` | Pada CPU 4x lebih lambat, 47 sampai 73% frame scroll lebih lama dari 25 ms. Pada kecepatan penuh 0 sampai 2%. Fungsi JavaScript termahal adalah pengukuran `useScroll` di library Motion (`getComputedStyle` per event). Diukur di Chrome headless tanpa GPU. Saran: satu `useScroll` halaman yang dibagi, dan jangan pasang telemetry di HP. Putaran 2: 70% pada CPU 4x lebih lambat, 0 sampai 1% pada kecepatan penuh. |
| M-3 | `src/components/motion/section-reveal.tsx:15` | Di 3G lambat, hero muncul sekitar 2 detik, tetapi isi berikutnya baru terbaca 5,6 detik (7,5 sebelum H-2). Teksnya sudah ada di HTML. |
| M-4 | `AGENTS.md:3` | Masih menyebut diri "single source of truth" untuk desain lama. Terbuka sejak audit pertama (M-7). |
| M-5 | `src/data/archive.ts` | Tiga sertifikat berlabel `Verified`, tetapi `credentialUrl` semuanya `null`. Pengunjung tidak bisa memeriksa klaim itu. |
| M-6 | `src/components/motion/heatmap-wave.tsx:18-31` | Tooltip hari di grafik GitHub menutupi sel di sekitarnya dan tidak bisa ditutup dengan `Esc`, hanya dengan menggeser mouse, scroll, atau klik. Melanggar WCAG 1.4.13 (AA). Terulang di Chrome, WebKit, dan Firefox. Saran: tambahkan listener `keydown` untuk `Escape` di samping listener `scroll`. |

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
| L-9 | `src/components/shell/command-palette.tsx:21-27` | Mengetik `contact` atau `overview` di palette tidak menghasilkan apa pun. Entri Contact, Projects (`/projects`), dan Labs hilang di `ac49909`. |
| L-10 | `src/components/explorer/portfolio-explorer.tsx:136` | Di lebar 344px ke bawah tombol × turun ke baris sendiri dan memakan 52px. |
| L-11 | `src/components/shell/command-palette.tsx:108-113` | Membuka folder dari palette menggeser halaman 5px selama sekitar 40 ms, saat dua kunci scroll bertumpuk. |
| L-12 | `src/components/explorer/portfolio-explorer.tsx:268-270` | Back lalu Forward dengan cepat membuka lagi jendela yang sedang menutup, tetapi fokus tertinggal di `body`. `Tab` tetap masuk ke jendela. |
| L-13 | `src/components/explorer/portfolio-explorer.tsx:284` | Klik kanan pada latar gelap juga menutup explorer. |
| L-14 | `src/components/shell/entry.tsx:129` | Siku garis pohon Education tingginya tetap 19px, padahal chip ikut ukuran font browser. Pada font 16px pas; pada 20, 24, dan 32px ujungnya 5, 9,5, dan 18,5px di atas tengah chip. Hanya visual. Saran: tinggi dalam `rem`. |
| L-15 | `src/components/motion/scroll-progress-bar.tsx:84` | Pil `Education · 83%` muncul mulai 1100px, tetapi lebar kolom ikut ukuran font. Dengan font 20px di layar 1100px, atau 24px di 1280px, pil terpotong 80 sampai 95px di tepi kiri. Pil itu `aria-hidden`, dan nav tetap menandai section aktif. Saran: breakpoint dalam `rem`. |
| L-16 | `src/components/shell/entry.tsx:68` | Mode kontras tinggi Windows menghapus bagian tegak garis pohon karena memakai `background`, sementara sikunya (border) tetap terlihat. Hiasan saja. |

## Hasil per sumbu, putaran 3

Diukur pada build produksi `f6a99f1` di Chrome 159, kecuali ditulis lain. WebKit dan Firefox dijalankan lewat Playwright di Windows, jadi bukan Safari di perangkat Apple.

| Sumbu | Cek | Hasil |
|---|---|---|
| 1. Folder, explorer, Education | `Esc`, `Ctrl+K`, Back, dan kunci scroll di Chrome, WebKit, dan Firefox | Sama di ketiganya. `Ctrl+K` menutup explorer lalu membuka palette, `Esc` hanya menutup yang terbuka, halaman di belakang tidak bergerak |
| | Pindah folder lalu Back, 16 kali pada kecepatan penuh dan 8 kali pada CPU 4x lebih lambat | Selalu tertutup, 245 sampai 475 ms |
| | Garis pohon Education di 390, 768, 1440px, tertutup, terbuka, dan ditutup lagi, di tiga mesin | Meleset paling banyak 1px. Pada font browser yang diperbesar: L-14 |
| | Panel akordeon: `Enter`, `Space`, 7 klik cepat, zoom 400%, jarak teks WCAG 1.4.12 | `aria-expanded` selalu cocok dengan panel, tidak ada teks terpotong |
| | `Details` di 390px | Layar penuh, hanya kolom Name, baris kedua memuat tipe dan stack |
| | Suite explorer dan suite palette | 111 dari 111 dan 44 dari 44. Empat cek explorer sempat gagal saat beberapa uji berjalan bersamaan, lalu semuanya lolos saat diulang. Satu di antaranya (Back) diperiksa 24 kali, lihat baris di atas |
| 2. Overflow | 13 lebar, 4 halaman, scrollbar 0, 10, dan 15px | 0 overflow (52 dari 52). Subhalaman di WebKit dan Firefox juga 0 |
| | Garis dobel dari piksel | 0 (30 dari 30) |
| 3. Hydration | Mode dev, 29 kasus zona waktu, bahasa, tema, dan reduced motion | 0 peringatan hydration atau `useScroll`. Konsol WebKit dan Firefox bersih |
| | Jam WIB | Berisi begitu React aktif, 0,4 sampai 0,8 detik di WebKit dan Firefox |
| 4. Fetcher GitHub | 12 keadaan, dengan dan tanpa token: mati, 500, 403, HTML, `null`, data kurang, level atau jumlah rusak, koneksi dan isi yang menggantung | Selalu kembali ke grid tanpa angka. Batas 4 detik per sumber, `revalidate` 3600, header `Authorization` hanya ke `api.github.com` |
| | Build dengan token kanari | 0 kemunculan di berkas client dan hasil prerender |
| 5. Privasi | Nomor telepon, NPM, kredensial di berkas repo dan PDF CV | 0. Lihat C-1 |
| | Nama pemilik situs referensi di `src/` dan `public/` | 0 |
| | `rel="noopener noreferrer"` di 10 halaman | 30 dari 30 link eksternal |
| 6. Performa dan aksesibilitas | Commit React saat scroll | 40 dalam 220 frame |
| | Frame scroll di atas 25 ms, putaran scroll kedua | 0 dari 240 pada kecepatan penuh, 19 dari 240 pada CPU 4x lebih lambat. Scroll pertama setelah halaman dimuat, juga pada CPU 4x lebih lambat: 54% frame lambat (M-2) |
| | axe WCAG 2.2 AA, gelap dan terang, plus palette | 0 pelanggaran, kecuali L-2 dengan menu mobile terbuka |
| | Suite motion, termasuk reduced motion | 77 dari 77 |
| | Lighthouse URL live (`33de8f5`) | mobile 99, desktop 100, kategori lain 100, CLS 0 |
| 7. Build | `tsc`, `lint`, `test` (18), `build`, `pnpm audit --prod` | Lolos, 0 kerentanan |

**Temuan lama:** M-1, M-3, M-4, M-5, L-1, L-4 sampai L-9, dan L-13 masih ada di kode. Lokasi yang bergeser: L-1 `command-palette.tsx:145`, L-8 `globals.css:92`, L-13 `portfolio-explorer.tsx:307`. `timeline-track.tsx` di M-2 sudah dihapus. L-3, L-10, L-11, dan L-12 tidak diuji ulang.

**Tidak diuji:** Safari di iOS dan macOS, Linux, HP asli, screen reader, dan `GITHUB_TOKEN` asli.

## Hasil per sumbu, putaran 2

Diukur pada build produksi dengan perbaikan H-6 sampai H-9, di Chrome 159, kecuali ditulis lain.

| Sumbu | Cek | Hasil |
|---|---|---|
| 1. Folder dan explorer | 28 alur buka dan tutup: `Esc` berulang dengan jeda 0 sampai 150 ms, `Esc` ditahan, Back dan Forward beruntun, `Ctrl+K` saat jendela terbuka, membuka, atau menutup | Tidak ada jendela tersangkut. `Ctrl+K` menutup explorer lalu membuka palette, dan `Esc` hanya menutup yang sedang terbuka |
| | Kunci scroll: roda mouse, `PageDown`, `End`, geser jari di 390 dan 820px | Halaman tidak bergerak, daftar tetap bisa digulir |
| | `Details` di 390 dan 320px | Nama, status, tanggal, tipe, dan stack ada di setiap baris. Stack panjang dipotong dengan elipsis dan lengkap di preview |
| | `next/image` untuk 8 berkas `src/images/` | Semua termuat, 640x400, tanpa geseran tata letak |
| | Uji klik semua kontrol, tepi 320 sampai 1440px, axe di dua tema | 111 dari 111 |
| 2. Overflow | 13 lebar (320 sampai 2560px), 4 halaman, scrollbar 0, 10, dan 15px, termasuk saat folder mekar dan jendela bergerak. Chrome dan Brave di Windows | 0 overflow, 52 dari 52 di tiap browser |
| | Garis dobel dari piksel | 0 (30 dari 30) |
| 3. Hydration | Mode dev, 29 kasus zona waktu, bahasa, tema, dan reduced motion, plus pemakaian explorer | 0 peringatan hydration atau `useScroll` |
| 4. Fetcher GitHub | 429, HTML, data kurang, tanggal rusak, dua sumber macet. Batas waktu 4 detik per sumber | Selalu HTTP 200 dari cache dalam 0,03 detik, dengan fallback. Lihat M-1 |
| | Build dengan token kanari | 0 kemunculan di berkas client dan HTML |
| 5. Privasi | Nomor telepon, NPM, kredensial, metadata GPS pada 37 gambar | 0 di seluruh berkas repo dan di semua ref yang ter-push. Lihat C-1 |
| | Nama pemilik situs referensi | 0 di `src/` dan `public/`. Di `docs/`, `components/`, dan `AGENTS.md` masih ada sebagai sumber rujukan |
| | `rel="noopener noreferrer"` | 24 dari 24 link eksternal |
| 6. Performa dan aksesibilitas | Commit React saat scroll | 45 dalam 220 frame. Progres dan persen memakai `MotionValue` |
| | Folder mekar, jendela buka dan tutup | 0 dari 493 dan 2 dari 406 frame di atas 25 ms |
| | Nama tombol ikon, `MotionConfig reducedMotion="user"` | Semua tombol bernama, lewat `aria-label` atau teks `sr-only`. Reduced motion aktif, folder tetap tertutup |
| | Lighthouse URL live (`ac49909`) | mobile 99, desktop 100, kategori lain 100, CLS 0 |
| 7. Build | `tsc`, `lint`, `test`, `build`, `pnpm audit --prod` | Lolos, 0 kerentanan |

**Tidak diuji:** Safari, Firefox, Linux, HP asli, screen reader, dan `GITHUB_TOKEN` asli. Lebar scrollbar 15px di Linux ditiru di Windows.

## Hasil per sumbu, putaran 1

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
