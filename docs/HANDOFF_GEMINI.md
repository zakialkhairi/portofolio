# HANDOFF_GEMINI.md: serah terima `v1.0-rc`

> **Fase R1 (2026-12-30):** tampilan dirombak. Ruler, FX, SFX, intro `FIG_001`, crosshair, dan reveal di bawah ini sudah dihapus, dan heatmap memakai data asli tanpa token. Acuan visual sekarang: [`FIGMA_TOKENS_EXTRACTED.md`](FIGMA_TOKENS_EXTRACTED.md).

Ditulis 31 Des 2026 di akhir Fase 4. Situs: https://zakialkhairi.vercel.app (auto-deploy dari `main`).

## Baca dulu

- **`AGENTS.md` sudah usang.** Isinya masih desain lama (latar krem, Eixample Villa) dan bertentangan dengan `docs/DESIGN_SPEC.md`. Ikuti `DESIGN_SPEC.md` dan kode yang ada. Jangan "kembalikan" desain ke `AGENTS.md`.
- Next.js 16.5.3 dengan pnpm. Baca `node_modules/next/dist/docs/` sebelum memakai API Next.
- Nomor telepon **tidak boleh** masuk repo (publik). Mulai dari clone baru; jangan push clone lama.
- Jalankan `pnpm` hanya di root repo ini. Di folder induk ia bisa naik ke `C:\Users\ASUS\package.json` dan mengubah instalasi di sana.
- Cek: `pnpm tsc --noEmit && pnpm lint && pnpm test && pnpm build`.

## Fitur stabil

- Home satu halaman: hero, About, heatmap, Stack, Experience, 5 flagship, 4 lab, Notes (judul saja), Contact, footer.
- `/projects` (filter kategori), 5 `/projects/[slug]`, 404, `/llms.txt` versi ringkas.
- Tema gelap dan terang.
- Motion: intro `FIG_001` (sekali per sesi), stroke monogram, crosshair kursor, micro-ruler (≥1280px), reveal saat scroll, FX `SNOW/RAIN/SAND` dan SFX (default `OFF`), menghormati `prefers-reduced-motion`.
- Command palette `⌘K` / `Ctrl+K` atau tombol search: navigasi, proyek, copy email, tema, FX, replay intro, GitHub, LinkedIn.

## File kunci

| File | Isi |
|---|---|
| `src/data/projects.ts` | Proyek, lab, pengalaman, sertifikasi |
| `src/data/site-config.ts` | Nama, tautan, avatar, `navItems` |
| `src/app/projects/[slug]/page.tsx` | Halaman case study |
| `src/components/motion/*` | Semua motion dan FX |
| `src/components/shell/command-palette.tsx` | `⌘K`; kirim event `fx-mode` ke `ambient-fx-bar.tsx` |
| `src/app/layout.tsx` | Boot script tema dan intro |
| `src/app/globals.css` | Token warna, tipografi, animasi intro |
| `src/lib/github.ts` | Fetch heatmap (server only) |
| `scripts/fetch-fonts.mjs` | Unduh Chillax saat install dan build (lisensi melarang commit font) |

## GitHub heatmap

Live saat ini menampilkan **`SAMPLE_PREVIEW`** (data contoh, diberi label). `GITHUB_TOKEN` belum dipasang di Vercel. Pasang token read-only (`read:user`) lalu redeploy. Mode live sudah diuji lokal di Fase 2. Revalidasi 6 jam. Jika GitHub gagal, UI menampilkan state error.

## Audit `impeccable` dan `anti-slop` (Fase 4)

| Cek | Cakupan | Hasil |
|---|---|---|
| `impeccable detect --json src` | seluruh `src/` | 0 temuan |
| Kontras teks ≥ 4.5:1 | `/`, `/projects`, `/projects/lintara`, 404; 390/768/1440; gelap dan terang | lolos |
| Overflow horizontal | sama | 0 |
| Tinggi target `a`/`button` ≥ 44px | sama | lolos |
| Focus ring (90 kali `Tab` per halaman) | 390 dan 1440 | lolos |
| Frasa slop, em dash, `gradient`, nama situs referensi | grep `src/` | bersih (gradient hanya hatch dan crosshair) |
| `⌘K`: panah, Enter, Esc, fokus kembali, trap | 1440 | lolos |

Temuan yang diperbaiki: navigasi ke hash yang sama tidak scroll ulang, seleksi `Copy email` hilang setelah label berubah, heading grup palette tanpa style.

Audit otomatis tidak mengukur kontras teks di dalam SVG, popover, atau dialog. Ini bukan seluruh checklist `DESIGN_SPEC.md` §8.

## Utang Fase 5

1. Case study lebih dalam. Alasan trade-off di halaman proyek disimpulkan dari stack; **minta Zaki memvalidasi** sebelum diperluas.
2. Tulis 2 artikel Notes (`TODO-15`).
3. Lengkapi `/llms.txt`; tambah `/index.md`.
4. `opengraph-image.tsx` dan JSON-LD (`Person`).
5. Bereskan `docs/TODO_LINKS.md`: avatar (`TODO-01`), repo dan tahun ESP32/Group 11/Applytics (`06`-`08`), tanggal asdos (`09`), IPK (`10`), screenshot proyek (`12`), CV baru (`13`), token (`14`).
6. Pertanyaan terbuka untuk Zaki:
   - Semester dan lulus: brief menulis semester 6 dan lulus Agustus 2027; masuk 2024 berarti semester 5 pada Des 2026.
   - Apakah `pachamat06/NTD---Navigasi-Transportasi-Umum-untuk-Penyandang-Disabilitas` proyek Group 11?
   - Hapus font Eixample Villa di `public/fonts/` (berbayar, dari `fonnts.com`, tidak dipakai, publik)?
   - Selaraskan atau hapus `AGENTS.md` lama?
7. Lighthouse di situs live (lokal sudah 99 sampai 100).
8. Temuan MEDIUM dan LOW di `docs/AUDIT_REPORT.md`.

## Risiko untuk smoke test

- **Belum diuji:** perangkat sentuh asli, Safari asli, screen reader, bunyi SFX. Hasil audit terbaru ada di `docs/AUDIT_REPORT.md`.
- **Intro** menutupi konten sekitar 1,4 detik di kunjungan pertama; bisa memengaruhi LCP.
- **Reveal:** elemen di bawah layar transparan sampai di-scroll. Screenshot full-page otomatis bisa tampak kosong.
- **Build** butuh jaringan ke Fontshare. Jika Fontshare mati, build gagal.
- **Palette** tertutup menu mobile jika menu itu terbuka saat `Ctrl+K` ditekan (M-4 di laporan audit).
- **Replay intro** memuat ulang halaman, jadi FX dan SFX kembali `OFF`.
