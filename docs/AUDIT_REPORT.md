# AUDIT_REPORT.md: audit adversarial `v1.0-rc`

Fase 4A, 30 Des 2026. Target: tag `v1.0-rc` (`8edf9be`). Nomor baris mengacu ke tag itu.

| Severity | Jumlah | Status |
|---|---|---|
| CRITICAL | 0 | |
| HIGH | 3 | 2 diperbaiki, 1 menunggu keputusan pemilik |
| MEDIUM | 7 | dicatat |
| LOW | 13 | dicatat |

## HIGH

### H-1. Navigasi utama mati setelah klik pertama (diperbaiki)

`src/components/shell/sys-nav.tsx:17,36`, `src/components/shell/command-palette.tsx:76`

- **Gejala:** di `/`, tautan HOME, logo, dan `⌘K` Home tidak menggulung ke atas. Klik kedua ke section yang sama juga tidak bergerak. Ada sejak Fase 2, lolos dari audit Fase 4.
- **Bukti:** scroll di 2500px, klik HOME, posisi tetap 2500px. Sama di Chromium, Firefox, dan WebKit, 390 dan 1440px.
- **Sebab:** router Next tidak menggulung kalau tidak ada segmen yang berubah. Navigasi ke URL yang sama juga menyisakan permintaan scroll yang diputar ulang di klik berikutnya, jadi urutan STACK, STACK, HOME berakhir di Stack.
- **Perbaikan:** `src/lib/scroll-in-page.ts`, dipakai navbar, logo, dan palette, dengan tes. Diuji ulang di tiga browser, termasuk reduced motion.

### H-2. Dokumen publik memuat detail privasi operasional (diperbaiki)

`docs/HANDOFF_GEMINI.md:9` dan bagian "Risiko untuk smoke test". Kalimatnya dihapus. Detail disampaikan langsung ke pemilik, tidak ditulis di repo publik.

### H-3. Font berbayar dibagikan ke publik (terbuka)

`public/fonts/fonnts.com-Eixample_Villa_*.otf` (6 file)

- `AGENTS.md` §4.2 menyebut Eixample Villa font berbayar. File ini berasal dari `fonnts.com`, dan bukti lisensi tidak ada di repo.
- Tidak dipakai kode mana pun, tetapi bisa diunduh dari situs live (HTTP 200) dan dari GitHub.
- Tidak dihapus karena ini aset milik Zaki dan izinnya belum dijawab. Penghapusan dari `main` tidak menghapusnya dari riwayat Git.

## MEDIUM

| ID | Lokasi | Temuan |
|---|---|---|
| M-1 | `src/components/sections/cad-github-heatmap.tsx:50` | Pengunjung live melihat instruksi internal `connect GITHUB_TOKEN in Vercel`. Hilang setelah token dipasang (`TODO-14`). |
| M-2 | `src/components/sections/about-profile.tsx:28`, `src/data/projects.ts:504` | "Sixth-semester" bertentangan dengan masuk 2024 (Des 2026 = semester 5). Perlu jawaban Zaki, termasuk soal lulus Agustus 2027. |
| M-3 | `public/Muhammad_Zaki_Al_Khairi_CV_EN.pdf` | CV tidak memuat peran asisten dosen, Lintara, atau Finpro Kemjar, dan menampilkan IPK 3.22 yang sengaja tidak ditampilkan situs (`TODO-10`, `TODO-13`). |
| M-4 | `src/components/shell/command-palette.tsx:51`, `sys-nav.tsx:65` | `Ctrl+K` saat menu mobile terbuka: menu menutupi kolom pencarian palette (top layer popover). Butuh keyboard fisik di lebar < 768px. Saran: tutup `:popover-open` saat palette dibuka. |
| M-5 | `src/components/motion/particle-canvas.tsx:23` | Setiap `resize` menghapus tumpukan salju/pasir dan mengacak ulang partikel. Di HP, ini berpotensi terjadi saat address bar muncul atau hilang. Piksel tumpukan turun dari 1125 ke 90 setelah tinggi berubah 56px. |
| M-6 | `scripts/fetch-fonts.mjs:20` | Build gagal kalau Fontshare mati. Isi file juga tidak diverifikasi dengan hash, hanya 4 byte pertama. |
| M-7 | `AGENTS.md` | Instruksi desain lama masih menyebut dirinya "single source of truth" dan bertentangan dengan `docs/DESIGN_SPEC.md`. Agen berikutnya bisa mengembalikan desain lama. |

## LOW

| ID | Lokasi | Temuan |
|---|---|---|
| L-1 | `src/components/shell/command-palette.tsx:53` | `event.key` bisa `undefined` pada event sintetis (misalnya autofill) dan melempar `TypeError`. |
| L-2 | `src/components/shell/command-palette.tsx:53` | `Ctrl+Shift+K` (konsol Firefox) ikut dibajak, dan tombol yang ditahan membuat palette berkedip (`event.repeat`). |
| L-3 | `src/components/shell/sys-nav.tsx:38`, `command-palette.tsx:108` | Nama aksesibel tidak memuat teks yang terlihat (`ZK`, `⌘K`). WCAG 2.5.3, axe `label-content-name-mismatch`. |
| L-4 | `src/components/shell/command-palette.tsx:151` | Hasil `Copy email` tidak diumumkan ke screen reader. |
| L-5 | `src/components/shell/command-palette.tsx:113` | Pengguna Windows dan Linux melihat `⌘K`, bukan `Ctrl K`. |
| L-6 | `src/components/motion/ambient-fx-bar.tsx:83` | Panel FX punya `aria-label` tanpa `role`, dan berada di luar landmark (axe `region`). |
| L-7 | `src/components/motion/ambient-fx-bar.tsx:16` | `bg-bg` menimpa hover `.btn`, jadi tombol FX tidak punya hover. |
| L-8 | `src/app/icon.png`, `src/app/favicon.ico` | Ikon tab bertuliskan `AZ`, monogram situs `ZK`. |
| L-9 | `src/components/shell/blueprint-footer.tsx:8` | Footer produksi menampilkan `STATUS DEV`. |
| L-10 | `next.config.ts:3` | Tidak ada header `X-Content-Type-Options`, `Referrer-Policy`, atau `frame-ancestors`. Risiko kecil: situs statis tanpa login. |
| L-11 | `src/lib/github.ts:1` | Tidak ada `import "server-only"`. Token aman sekarang, tetapi impor dari komponen client tidak akan digagalkan build. |
| L-12 | `src/app/llms.txt/route.ts:20` | URL ditulis sebagai teks, bukan tautan Markdown (Lighthouse `llms-txt`). Kerjakan bersama Fase 5. |
| L-13 | `public/images/`, `.commandcode/` | Gambar yang tidak dipakai kode ikut dipublikasikan, dan dua screenshot halaman error ikut ter-commit. |

## Hasil uji

| Area | Cek | Hasil |
|---|---|---|
| Identitas | String situs referensi, nomor telepon, dan `+84` di `src/`, `public/`, `scripts/` | Bersih. Nama situs referensi hanya ada di dokumen desain sebagai atribusi. Teks PDF CV tidak memuat nomor telepon. |
| Metadata gambar | EXIF GPS di `public/images/` | Tidak ada. |
| Rahasia | Pola token di file yang di-track | Bersih. |
| `GITHUB_TOKEN` | Build dengan token kanari, lalu cari di `.next/static` dan HTML | 0 kebocoran. Token ditolak menghasilkan state error yang dicoba ulang tiap 6 jam. |
| XSS | `dangerouslySetInnerHTML` di `layout.tsx:49-50`; filter proyek | Dua konstanta statis. Filter memakai state, tidak membaca URL. |
| `target="_blank"` | Seluruh `src/` | Tidak dipakai. |
| Dependensi | `pnpm audit --prod` | 0 kerentanan. |
| Hydration | Mode dev, 3 zona waktu, locale `de-DE`, tema gelap dan terang | 0 peringatan. |
| Tanpa JavaScript | `/` | Konten terbaca, intro tidak menutupi. |
| FX `OFF` | Hitung `requestAnimationFrame` saat idle, setelah scroll, dan setelah FX dimatikan | 0 panggilan, 0 canvas, 0 animasi berjalan. |
| Reveal | Navigasi client, back/forward, ganti filter | Tidak ada elemen yang tetap transparan di layar. |
| Fokus | `Esc` pada `⌘K` mengembalikan fokus; `SKIP [ESC]` lewat keyboard dan tap | Lolos di Chromium, Firefox, WebKit. |
| Fokus tertutup elemen sticky | 70 kali `Tab`, 390 dan 1024px | Lolos di Chromium dan Firefox. WebKit menandai grid heatmap sekali di 390px, belum dipastikan. |
| Teks 200% | 320 dan 390px | 0 overflow horizontal. |
| axe-core | 3 halaman, palette, panel FX, gelap dan terang | Hanya L-3 dan L-6. |
| Lighthouse mobile, lokal | `/` dan `/projects/lintara` | Performance 99 dan 100. Accessibility, Best Practices, SEO 100. CLS 0. |
| Build | `tsc`, `lint`, `test` (8), `build` | Lolos. |

Tidak diuji: perangkat sentuh dan Safari asli (WebKit Playwright bukan Safari), screen reader, bunyi SFX, Lighthouse di situs live.
