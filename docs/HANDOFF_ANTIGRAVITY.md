# Handoff ke Antigravity CLI: v2.2.0

Diperbarui 2026-12-30 oleh Claude Code setelah fase P1, P2, dan P3. Baca file ini, lalu `docs/FIGMA_TOKENS_EXTRACTED.md`. Untuk visual, file token itu mengalahkan `docs/DESIGN_SPEC.md` dan `AGENTS.md` (`AGENTS.md` masih menggambarkan desain terang lama).

Rilis ini bertag `v2.2.0`. Tag lama jangan ditimpa atau dipindah: `v2.0-rc`, `v2.0.0`, `v2.1.0-rc`, `v2.1.0` (`1107d36`, rilis sebelum P1), dan `v2.1-rc` (`ada0bac`, lebih baru dari `v2.1.0` walau namanya mirip).

**Terkunci sejak P1, jangan diubah tanpa permintaan Zaki:** daftar stack, daftar proyek, lokasi, jurusan, navbar (`Home` dan `Projects` saja), dan susunan Contact. Footer memang sudah dihapus.

## 0. Sebelum menulis kode

- Next.js 16.5.3 berbeda dari yang umum dikenal. Baca panduan terkait di `node_modules/next/dist/docs/`.
- Gerbang wajib: `pnpm tsc --noEmit && pnpm lint && pnpm test && pnpm build`.
- `src/data/content.test.mjs` menolak di `src/`: kata klise (`seamless`, `robust`, `passionate`, dan lain-lain), em dash, `[TODO`/`[VERIFY`, dan nomor telepon.
- Jangan tambah GSAP, Three.js, atau dependensi berat. Jangan tampilkan angka yang tidak bisa dibuktikan.
- Jangan kembalikan penggaris margin kiri, tombol melayang `FX`, atau intro yang memblokir halaman.
- Push ke `main` otomatis deploy ke Vercel.

## 1. Peta file

### Halaman dan rute (`src/app/`)

| File | Isi |
|---|---|
| `layout.tsx` | font Funnel Display, Funnel Sans, Geist Mono; pembungkus `overflow-x-clip`; kolom `max-w-3xl border-x`; JSON-LD `Person`; favicon gelap dan terang (`metadata.icons`); skrip boot tema dan pengaman reveal 4 detik |
| `page.tsx` | urutan section halaman utama |
| `projects/`, `projects/[slug]/`, `notes/[slug]/` | indeks, case study, technical notes |
| `llms.txt/`, `index.md/`, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx` | keluaran mesin, semua dibaca dari `src/data` |
| `globals.css` | token gelap dan terang, `screen-line-before`/`after`, `hatch`, `.draw-line`, backdrop explorer, fallback `scripting: none` dan `print` |

### Folder dan file explorer (`src/components/explorer/`)

| File | Fungsi |
|---|---|
| `interactive-folder-card.tsx` | dua folder tertutup; fan-out 3 gambar dan flap miring saat hover atau fokus keyboard |
| `portfolio-explorer.tsx` | jendela di atas `<dialog>`: path, cari, sort, filter, view switch; `AnimatePresence` untuk buka dan tutup |
| `explorer-views.tsx` | tabel `Details` dan grid `Icons`; subline Type dan Stack saat kolomnya disembunyikan |
| `explorer-preview.tsx` | panel preview |
| `folder-link.tsx` | hash URL sebagai state buka: `openFolder`, `closeFolder`, `FolderLink` |

### Motion (`src/components/motion/`)

| File | Fungsi |
|---|---|
| `motion-provider.tsx` | `MotionConfig reducedMotion="user"`, `usePrefersReducedMotion` |
| `scroll-progress-bar.tsx` | garis progres, pill `Section · %` (`SectionTelemetry`), scroll-spy (`useActiveSection`) |
| `magnetic-hero-status.tsx` | banner atas. Seluruh kotak menangkap mouse: teks condong maks 16 px dan 10 px, cahaya 6% dan polkadot (`dots`) di belakangnya, kalimatnya berganti tiap 4 detik (`rotating-availability.tsx`, CSS `.phrase`). Scroll: turun 0 ke 20 px, opacity 1 ke 0.4 |
| `section-reveal.tsx` | reveal section, pemicu `.draw-line`, konstanta `EASE` |
| `animated-separator.tsx` | crosshair di ujung separator |
| `stagger-item.tsx` | stagger baris dan chip |
| `heatmap-wave.tsx` | gelombang kolom heatmap, tooltip per hari (`data-tip`, popover) |

### Shell, section, data, lib

| Lokasi | Isi |
|---|---|
| `src/components/shell/` | header (logo, `Home` dan `Projects` di tengah), theme toggle, `Section`/`SubSection`, separator (satu-satunya tempat arsir diagonal), `entry.tsx` (akordeon Experience dan Education), komponen halaman detail |
| `src/components/motion/pixel-cat-companion.tsx` | kucing dan bantalannya di pojok kanan bawah halaman utama. Kucing bangun saat mouse menyentuhnya, dan selama ia bangun bantalannya bisa digeser. Perilakunya di `src/lib/pixel-cat.ts`. Sprite di `public/sprites/cat/` dipotong oleh `scripts/slice-cat-sprites.py` dari `src/images/cat-sheet-raw.jpg` dan dua gambar bantalan di `src/images/profile/` |
| `src/components/sections/` | satu file per section; `archive-section.tsx` memasang dua folder dan explorer |
| `src/data/site-config.ts`, `projects.ts`, `notes.ts` | identitas, proyek, lab, stack, experience, education, certifications, notes |
| `src/data/archive.ts` | baris explorer, diturunkan dari `projects.ts` |
| `src/data/media.ts` | gambar per slug proyek, id sertifikat, dan nama item stack |
| `src/images/` | logo, sertifikat, ikon stack, gambar proyek (2 masih SVG placeholder); cara mengganti ada di `src/images/README.md` |
| `src/lib/` | `explorer.ts` (sort, cari, tanggal), `contributions.ts`, `github.ts`, `scroll-in-page.ts`, `wib.ts`; test di file `*.test.mjs` |

### Aset gambar final

| Lokasi | Berkas |
|---|---|
| Favicon, `public/` | `favicon-light.png` (tab terang), `favicon-dark.png` (tab gelap dan ikon Apple), `favicon.ico` (cadangan, karena browser kadang memintanya). Dua yang pertama diatur di `metadata.icons`. Jangan taruh `favicon.ico` atau `icon.png` di `src/app/` karena akan menang |
| Logo dipakai, `src/components/shell/logo.tsx` | satu `path` SVG, 8 x 6 kotak, untuk header dan gambar OG. Warnanya mengikuti tema |
| Logo asli, `src/images/logo/` | `new-logo-for-dark.png`, `new-logo-for-light.png`. Versi sebelumnya, tidak dipakai: `zk-dark-new.png`, `zk-light-new.png`, `personal-logo-darkMode.png`, `personal-logo-lightMode.png` |
| `src/images/certificates/` | `CCNASRWE.png`, `CCNAITN.png`, `RH-LINUX-FUNDAMENTAL.png` |
| `src/images/projects/` | `lntara.png` (asli, ejaan nama berkas memang begitu). Placeholder: `esp32-solar-bms.svg`, `multimodal-route.svg` (NTD) |
| `src/images/stacks/languages/` | `typescript.png`, `javascript.png`, `python.png`, `c.png`, `cpp.png`, `java.png` |
| `src/images/stacks/frontend-ui/` | `nextjs.png`, `react.png`, `tailwind-css.png`, `maplibre.svg`, `figma.png` |
| `src/images/stacks/backend-data/` | `nodejs.png`, `express.png`, `postgresql.png`, `mysql.png`, `sqlite.png`, `redis-upstash.png`, `postman.png` |
| `src/images/stacks/system-network-iot/` | `ubuntu.png`, `kali.png`, `docker.png`, `arduino.png`, `vercel.png`, `netlify.png` |
| `src/images/stacks/tooling-security/` | `git.png`, `github.png`, `chatgpt.png`, `claude.png`, `gemini.png` |

Item stack tanpa logo memakai ikon Lucide: SQL, Motion, ESP32, Playwright. Koreksi terang dan gelap per logo ada di `ICON_FIXES`, `src/components/sections/stack-section.tsx`.

## 2. Jebakan yang sudah ditemukan

- `MotionConfig` tidak mengurangi motion value yang diikat ke `style`. Komponen seperti itu harus memeriksa `usePrefersReducedMotion`.
- `MotionConfig` juga tidak mengurangi animasi string `transform` (dipakai agar jalan di compositor). Blok reduced motion di `globals.css` mematikannya lewat `[data-reveal]`, jadi elemen seperti itu wajib punya atribut tersebut.
- `<dialog>` explorer adalah panggung transparan selayar. Ia baru ditutup di `onExitComplete`. Menutupnya lebih awal menghilangkan animasi keluar.
- `history.back()` baru terjadi beberapa saat kemudian. Tutup folder hanya lewat `closeFolder`, yang menahan panggilan kedua.
- Klik pertama pada item menggeser daftar. Karena itu klik ganda ditangani di `onClickCapture` jendela, bukan `onDoubleClick` per baris.
- Saat server render, jendela explorer ikut di HTML supaya daftar proyek ada tanpa JavaScript.
- `LayoutGroup id` memisahkan dua `explorer-view-indicator`. Tanpa itu indikator melompat antar switch.
- `sr-only` memakai `position: absolute`. Jangan tambah `relative` pada elemen yang sama.
- Jangan beri `transform` pada leluhur link judul proyek: link `after:absolute` yang melar ke seluruh baris akan menyusut.
- Satu batas hanya digambar satu elemen. Dua garis 1 px bersebelahan terlihat sebagai 2 px.
- Elemen reveal baru wajib diberi `data-reveal`, karena mulai `opacity: 0` di HTML server.
- Varian Tailwind `dark:` mengikuti OS, bukan tombol tema. Pakai `light:`.
- Cahaya banner sengaja diam di opacity 1%, bukan 0. Dari 0, hover pertama tersendat sekitar 170 ms saat gradien pertama kali digambar.
- Offset scroll banner memakai `56px` (tinggi header). Dengan `start start`, browser menghitung opacity dan `transform` dari titik mulai yang berbeda.

## 3. Hasil fase P3

- Audit akhir: `docs/AUDIT_REPORT_FINAL.md`. Tidak ada CRITICAL atau HIGH yang terbuka di kode situs.
- Case study Lintara dan NTD ditulis ulang dari kode dan laporan proyek. Angkanya terukur, jangan diubah tanpa mengukur lagi. ESP32 tidak diubah karena kode sumbernya tidak ditemukan.
- Logo di header dan gambar OG adalah satu `path` SVG di `src/components/shell/logo.tsx`. Bila logo diganti, telusuri ulang bentuknya, lalu buat ulang `favicon-light.png`, `favicon-dark.png`, dan `favicon.ico` di `public/`.
- `openGraph.url` di `layout.tsx` sengaja `"./"`, supaya tiap halaman memakai alamatnya sendiri.
- Smoke test 9 poin dan perintah deploy: `docs/RELEASE_CHECKLIST.md`.

## 4. Pekerjaan berikutnya

- [ ] HP asli, Safari (iOS, macOS), dan screen reader. Belum pernah diuji.
- [ ] Butuh keputusan Zaki: M-1 (gangguan API GitHub menimpa grafik bagus), M-3 (isi lambat di 3G), M-5 (label `Verified` tanpa tautan bukti), L-4 (CSP).
- [ ] M-2: kelancaran scroll di perangkat lambat.
- [ ] M-4: tulis ulang `AGENTS.md` sesuai desain ini, atau arsipkan.
- [ ] **C-1 (privasi, di luar kode) masih terbuka.** Tanyakan statusnya ke Zaki.
- [ ] Dua gambar proyek placeholder dan enam logo stack: ikuti `src/images/README.md`.

## 5. Menunggu input manual Zaki

- **Sudah tampil publik, belum dikonfirmasi:** chip SMA `Mathematics & Natural Sciences` (`src/data/projects.ts`, `education`). Berasal dari contoh di brief, bukan data lama.

Daftar lengkap di `docs/TODO_LINKS.md`. Yang masih terbuka:

- Konfirmasi email publik; `GITHUB_TOKEN` di Vercel (opsional).
- Lintara: jadikan repo publik, lalu isi `repoUrl`.
- Repo atau demo untuk ESP32 Solar Tracker, NTD, dan LAB-01.
- Gambar preview proyek dan CV PDF (belum memuat peran TA dan Lintara, dan masih memuat Applytics).
- Tautan kredensial untuk tiga sertifikat. Explorer melabeli ketiganya `Verified` tanpa link.
- Tahun masuk UI, periode TA.
- Metrik nyata: first paint Lintara di jaringan lambat, angka dari `main.cpp` ESP32.
- Simpan atau hapus: IME FTUI, SMA Negeri 8, CCNA ITN, Red Hat RH104.
- Logo untuk SQL, Motion, ESP32, dan Playwright. Sekarang memakai ikon garis pengganti.
