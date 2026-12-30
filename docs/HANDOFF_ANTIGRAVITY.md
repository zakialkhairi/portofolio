# Handoff ke Antigravity CLI: `v2.0-rc`

Ditulis 2026-12-31 oleh Claude Code (fase R1 sampai R3). Baca file ini, lalu `docs/FIGMA_TOKENS_EXTRACTED.md`. Untuk visual, file token itu mengalahkan `docs/DESIGN_SPEC.md` dan `AGENTS.md` (`AGENTS.md` masih menggambarkan desain terang lama).

## 0. Sebelum menulis kode

- Next.js 16.5.3 berbeda dari yang umum dikenal. Baca panduan terkait di `node_modules/next/dist/docs/`.
- Gerbang wajib: `pnpm tsc --noEmit && pnpm lint && pnpm test && pnpm build`.
- `src/data/content.test.mjs` menolak di `src/`: kata klise (`seamless`, `robust`, `passionate`, dan lain-lain), em dash, `[TODO`/`[VERIFY`, dan nomor telepon.
- Jangan tambah GSAP, Three.js, atau dependensi berat. Jangan tampilkan angka yang tidak bisa dibuktikan.
- Push ke `main` otomatis deploy ke Vercel.

## 1. Arsitektur `v2.0-rc`

### CSS dan sistem garis

| File | Isi |
|---|---|
| `src/app/globals.css` | token tema gelap dan terang, `screen-line-before`/`after`, `hatch`, `.draw-line`, `.stroke-draw`, animasi palette dan toast, fallback `scripting: none` dan `print` |
| `src/app/layout.tsx` | kolom `max-w-3xl border-x`, pembungkus `overflow-x-clip`, font Geist, JSON-LD `Person`, skrip boot tema |
| `src/components/shell/section.tsx` | `Section` (garis selebar viewport) dan `SubSection` (garis dalam kolom) |
| `src/components/shell/panel-separator.tsx` | strip hatch 32 px |
| `src/components/shell/detail.tsx` | `BackBar`, `Facts`, `Block`, `Pager` |

Aturan garis: satu batas hanya digambar oleh satu elemen. Dua garis 1 px yang bersebelahan terlihat sebagai 2 px.

### Motion (`src/components/motion/`)

| File | Fungsi |
|---|---|
| `motion-provider.tsx` | `MotionConfig reducedMotion="user"`, `usePrefersReducedMotion` |
| `scroll-progress-bar.tsx` | garis progres, label section dan persen, scroll-spy (`useActiveSection`) |
| `hero-motion.tsx` | gambar monogram, parallax, crosshair mouse |
| `section-reveal.tsx` | reveal section, pemicu `.draw-line`, konstanta `EASE` |
| `animated-separator.tsx` | crosshair di ujung separator |
| `stagger-item.tsx` | stagger baris dan chip |
| `timeline-track.tsx` | garis timeline tumbuh |
| `heatmap-wave.tsx` | gelombang kolom heatmap |

### Data layer

`src/data/site-config.ts` (identitas, about, nav), `src/data/projects.ts` (proyek, lab, stack, experience, education, certifications), `src/data/notes.ts` (2 technical notes). Halaman, `/llms.txt`, `/index.md`, dan sitemap semuanya membaca dari sini.

### GitHub fetcher

`src/lib/github.ts`: GraphQL bila ada `GITHUB_TOKEN` (server saja), lalu mirror publik `github-contributions-api.jogruber.de`, lalu placeholder tanpa angka. Revalidate 1 jam. Logika grid ada di `src/lib/contributions.ts` beserta testnya. UI: `src/components/sections/github-contributions.tsx`.

### Command palette

`src/components/shell/command-palette.tsx` (`cmdk`). Grup: Navigation, Projects, Notes, Actions. Fokus kembali ke pemicu diatur manual karena tidak memakai `Dialog.Trigger`. Toast dirender lewat portal karena `backdrop-blur` header mengurung elemen `fixed`. Animasi keluar memakai keyframes CSS pada `[data-state="closed"]`.

### Jebakan yang sudah ditemukan

- `MotionConfig` tidak mengurangi motion value yang diikat ke `style`. Komponen seperti itu harus memeriksa `usePrefersReducedMotion`.
- `motion` 15 dapat menjalankan `opacity` dari `useScroll` lewat ScrollTimeline dan tidak membaca perubahan rentang setelah render pertama.
- Jangan beri `transform` pada leluhur link judul proyek: link `after:absolute` yang melar ke seluruh baris akan menyusut.
- Section di bawah hero mulai `opacity: 0` di HTML server. Elemen reveal baru wajib diberi `data-reveal`.

## 2. Fase R4A: audit adversarial

Sudah dicek di R3 (Chrome headless, build produksi): 390, 768, 1440 px, gelap dan terang, pada `/`, `/projects`, `/projects/lintara`, `/notes/sqli-idor-finpro-kemjar`, dan 404. Tidak ada overflow horizontal, tabrakan header, atau teks di bawah 4.5:1. Verifikasi ulang, lalu kerjakan yang belum:

- [ ] Lighthouse mobile dan desktop pada URL live (target >= 95 di empat kategori).
- [ ] CLS dan 60fps diukur di perangkat asli atau dengan throttling CPU.
- [ ] Safari (iOS dan macOS) dan Firefox: `popover`, `dir="rtl"` heatmap, `backdrop-filter`, `@media (scripting: none)`.
- [ ] Sentuh di HP asli: target >= 44 px, menu mobile, palette dengan keyboard layar.
- [ ] Screen reader: urutan heading, pengumuman toast, label heatmap (`role="img"`, jadi tooltip per hari tidak terbaca).
- [ ] Keyboard penuh: tab order, focus ring di dua tema, `Esc` pada palette dan menu.
- [ ] Zoom 200% dan lebar 320 px.
- [ ] Keamanan: header di `next.config.ts` belum punya CSP; `GITHUB_TOKEN` tidak boleh sampai ke client.
- [ ] Privasi: tidak ada nomor telepon, NPM, atau tanggal lahir di `src/`, `public/`, PDF CV, `/llms.txt`, JSON-LD.

## 3. Fase R4B: konten dan rilis

Semua item di bawah **sudah ada** dalam bentuk dasar. Tugasnya memeriksa dan memperbaiki, bukan membuat dari nol.

| Tugas | File | Yang perlu dikerjakan |
|---|---|---|
| Case study `/projects/[slug]` (5) | `src/data/projects.ts`, `src/app/projects/[slug]/page.tsx` | cocokkan klaim dan trade-off dengan repo; minta konfirmasi Zaki |
| 2 technical notes | `src/data/notes.ts`, `src/app/notes/[slug]/page.tsx` | periksa akurasi teknis, jangan tambah angka karangan |
| `/llms.txt` | `src/app/llms.txt/route.ts` | cek sinkron dengan data layer setelah revisi konten |
| `/index.md` | `src/app/index.md/route.ts` | sama |
| `opengraph-image.tsx` baru | `src/app/opengraph-image.tsx` | desain ulang 1200x630, warna dari token, cek hasil PNG |
| JSON-LD | `src/app/layout.tsx` | `Person` sudah ada; pertimbangkan `CreativeWork` per proyek dan `TechArticle` per note; tanpa `telephone` |
| Deploy | Vercel | ikuti `docs/RELEASE_CHECKLIST.md`, smoke test semua rute di URL live |

## 4. Menunggu input manual Zaki

Daftar lengkap dan status terakhir ada di `docs/TODO_LINKS.md`. Yang masih terbuka:

- Konfirmasi email publik; `GITHUB_TOKEN` di Vercel (opsional).
- Lintara: jadikan repo publik, lalu isi `repoUrl`.
- Repo atau demo untuk ESP32 Solar Tracker, Multimodal Route (kandidat `NTD`, perlu konfirmasi), Applytics, LAB-01, LAB-02, LAB-04.
- Avatar (`public/images/avatar-mono.webp`, lalu isi `siteConfig.avatar`) dan gambar preview proyek.
- CV PDF belum memuat peran TA, Lintara, dan Finpro Kemjar.
- Tahun masuk UI (2023 atau 2024), periode TA, status Applytics, tautan badge CCNA.
- Metrik nyata: ukuran PMTiles dan first paint Lintara, angka dari `main.cpp` ESP32, detail Group 11.
- Simpan atau hapus: IME FTUI, SMA Negeri 8, CCNA ITN, Red Hat RH104.
- Ikon `icon.png` dan `favicon.ico` masih bertuliskan `AZ`, bukan `ZK`.
- `AGENTS.md` perlu ditulis ulang atau diarsipkan.
