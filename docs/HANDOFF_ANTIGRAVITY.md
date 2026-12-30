# Handoff ke Antigravity CLI: release candidate v2.1.0-rc

Ditulis ulang 2026-12-30 oleh Claude Code setelah fase R1 sampai R3 putaran ketiga. Baca file ini, lalu `docs/FIGMA_TOKENS_EXTRACTED.md`. Untuk visual, file token itu mengalahkan `docs/DESIGN_SPEC.md` dan `AGENTS.md` (`AGENTS.md` masih menggambarkan desain terang lama).

Tag yang sudah ada di remote, jangan ditimpa: `v2.0-rc` (`972ddd5`) dan `v2.0.0` (`4929c1a`). Keduanya lebih lama dari Education akordeon dan motion baru. Karena nama `v2.0-rc` sudah terpakai, kandidat ini diberi tag `v2.1.0-rc`.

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
| `layout.tsx` | font Funnel Display, Funnel Sans, Geist Mono; lapisan `hatch overflow-x-clip`; kolom `max-w-3xl border-x`; JSON-LD `Person`; skrip boot tema dan pengaman reveal 4 detik |
| `page.tsx` | urutan section halaman utama |
| `projects/`, `projects/[slug]/`, `notes/[slug]/` | indeks, case study, technical notes |
| `llms.txt/`, `index.md/`, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx` | keluaran mesin, semua dibaca dari `src/data` |
| `globals.css` | token gelap dan terang, `screen-line-before`/`after`, `hatch`, `.draw-line`, `.stroke-draw`, backdrop explorer, animasi palette dan toast, fallback `scripting: none` dan `print` |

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
| `hero-motion.tsx` | monogram, parallax, crosshair mouse |
| `section-reveal.tsx` | reveal section, pemicu `.draw-line`, konstanta `EASE` |
| `animated-separator.tsx` | crosshair di ujung separator |
| `stagger-item.tsx` | stagger baris dan chip |
| `heatmap-wave.tsx` | gelombang kolom heatmap, tooltip per hari (`data-tip`, popover) |

### Shell, section, data, lib

| Lokasi | Isi |
|---|---|
| `src/components/shell/` | header, footer, command palette, theme toggle, `Section`/`SubSection`, separator, `entry.tsx` (akordeon Experience dan Education), komponen halaman detail |
| `src/components/sections/` | satu file per section; `archive-section.tsx` memasang dua folder dan explorer |
| `src/data/site-config.ts`, `projects.ts`, `notes.ts` | identitas, proyek, lab, stack, experience, education, certifications, notes |
| `src/data/archive.ts` | baris explorer, diturunkan dari `projects.ts` |
| `src/data/media.ts` | gambar per slug proyek dan id sertifikat |
| `src/images/projects/`, `src/images/certificates/` | 8 SVG placeholder; cara mengganti ada di `src/images/README.md` |
| `src/lib/` | `explorer.ts` (sort, cari, tanggal), `contributions.ts`, `github.ts`, `scroll-in-page.ts`, `wib.ts`; test di file `*.test.mjs` |

### Command palette

`src/components/shell/command-palette.tsx` (`cmdk`). Grup: Folders, Navigation, Projects, Notes, Actions. Dari halaman utama, explorer dibuka setelah fokus kembali ke pemicu, supaya `Esc` mengembalikan fokus ke sana. Dari halaman lain, palette menavigasi ke `/#folder-…`. `⌘K` menutup explorer lebih dulu, karena dialog modal membuat sisa halaman inert.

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

## 3. Fase R4A: audit adversarial ulang

Laporan terakhir: `docs/AUDIT_REPORT_V2.md`, putaran 2 (dibuat sebelum Education akordeon dan motion baru).

Sudah dicek di R3 (Chrome headless, build produksi): 390, 768, 1440 px, gelap dan terang. `Esc` dan `⌘K` terhadap explorer, palette dan toast, tidak ada overflow horizontal, tidak ada garis dobel, explorer di HP menyembunyikan `Type` dan `Stack` lalu menampilkannya sebagai subline.

Kerjakan berurutan, catat hasil di `docs/AUDIT_REPORT_V3.md`:

- [ ] 1. Jalankan `pnpm tsc --noEmit && pnpm lint && pnpm test && pnpm build`. Semua harus hijau.
- [ ] 2. Lighthouse mobile dan desktop di URL live. Belum diukur sejak akordeon dan motion baru.
- [ ] 3. Safari (iOS dan macOS) dan Firefox: `<dialog>`, `::backdrop`, `popover` tooltip heatmap, akordeon `grid-template-rows`, garis pohon Education, flap 3D folder, `dir="rtl"` heatmap.
- [ ] 4. HP asli: folder (gambar menyembul statis), explorer layar penuh, target sentuh >= 44 px, tooltip heatmap saat di-tap, palette dengan keyboard layar.
- [ ] 5. Screen reader: nama folder, `aria-expanded` akordeon, pengumuman jumlah item dan toast, label heatmap.
- [ ] 6. 60fps di perangkat asli. Di CPU 4x lebih lambat (headless) frame scroll sudah berat (M-2), dan motion R2 menambah sekitar 1 sampai 2 ms per frame. Di kecepatan penuh tidak berubah.
- [ ] 7. Keamanan: `next.config.ts` belum punya CSP; `GITHUB_TOKEN` tidak boleh sampai ke client.
- [ ] 8. Temuan lama yang masih terbuka: M-1 (fallback GitHub menimpa grafik bagus), M-3 (isi lambat di 3G), M-5 (label `Verified` tanpa bukti), L-9 (palette tanpa Contact).
- [ ] 9. **C-1 di `AUDIT_REPORT_V2.md` (privasi, di luar kode) tercatat terbuka.** Tanyakan statusnya ke Zaki.

## 4. Fase R4B: konten dan rilis

Semua sudah ada. Tugasnya memeriksa dan memperbaiki.

| Tugas | File | Yang perlu dikerjakan |
|---|---|---|
| Case study (5) | `src/data/projects.ts`, `src/app/projects/[slug]/page.tsx` | cocokkan klaim dan trade-off dengan repo, minta konfirmasi Zaki |
| Technical notes (2) | `src/data/notes.ts` | periksa akurasi teknis, jangan tambah angka karangan |
| Gambar proyek dan sertifikat | `src/images/*`, `src/data/media.ts` | ganti placeholder dengan gambar asli 16:10; SVG placeholder gelap juga saat tema terang |
| `/llms.txt`, `/index.md` | `src/app/llms.txt/route.ts`, `src/app/index.md/route.ts` | cek sinkron setelah revisi konten |
| OG image | `src/app/opengraph-image.tsx` | samakan dengan font dan warna desain ini, cek PNG 1200x630 |
| JSON-LD | `src/app/layout.tsx` | `Person` sudah ada; tanpa `telephone` |
| `AGENTS.md` | root | tulis ulang sesuai desain ini atau arsipkan (M-4) |
| Deploy dan tag rilis | Vercel, git | ikuti `docs/RELEASE_CHECKLIST.md`, smoke test semua rute di URL live (13 rute 200, `/nope` 404), lalu beri tag `v2.1.0`; jangan pindahkan tag lama |

## 5. Menunggu input manual Zaki

- **Sudah tampil publik, belum dikonfirmasi:** chip SMA `Mathematics & Natural Sciences` (`src/data/projects.ts`, `education`). Berasal dari contoh di brief, bukan data lama.

Daftar lengkap di `docs/TODO_LINKS.md`. Yang masih terbuka:

- Konfirmasi email publik; `GITHUB_TOKEN` di Vercel (opsional).
- Lintara: jadikan repo publik, lalu isi `repoUrl`.
- Repo atau demo untuk ESP32 Solar Tracker, Multimodal Route, Applytics, LAB-01, LAB-02, LAB-04.
- Avatar, gambar preview proyek, dan CV PDF (belum memuat peran TA, Lintara, Finpro Kemjar).
- Tautan kredensial untuk tiga sertifikat. Explorer melabeli ketiganya `Verified` tanpa link.
- Tahun masuk UI, periode TA, status Applytics.
- Metrik nyata: ukuran PMTiles dan first paint Lintara, angka dari `main.cpp` ESP32, detail Group 11.
- Simpan atau hapus: IME FTUI, SMA Negeri 8, CCNA ITN, Red Hat RH104.
- Ikon `icon.png` dan `favicon.ico` masih bertuliskan `AZ`, bukan `ZK`.
