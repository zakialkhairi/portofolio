# RELEASE_CHECKLIST.md

> **Target Release:** `v2.1.0` (Phase R4B Production Release; tag `v2.0.0` sudah dipublikasikan di `origin` pada `4929c1a`, jangan ditimpa)
> **Owner:** Muhammad Zaki Al Khairi (`zakialkhairi`)
> **Production URL:** `https://zakialkhairi.vercel.app`

---

## 1. Panduan Mengganti Placeholder Gambar (`src/images/`) Sebelum `vercel --prod`

Saat ini 5 preview proyek di `src/images/projects/` dan 3 preview sertifikat di `src/images/certificates/` masih berupa gambar skematis `.svg` (ditampilkan di Interactive Folder, File Explorer preview, dan cover halaman `/projects/[slug]` dengan label `Placeholder drawing`).

### Daftar file placeholder
- **Proyek (`src/images/projects/`):**
  - `lintara.svg` -> screenshot peta stasiun + layer kepadatan Lintara
  - `finpro-kemjar.svg` -> tampilan portal atau perbandingan handler vulnerable vs patched
  - `esp32-solar-bms.svg` -> foto rakitan hardware ESP32 + servo/LCD atau diagram blok sistem
  - `multimodal-route.svg` -> screenshot alur rute aksesibilitas atau hasil Playwright test
  - `applytics.svg` -> tampilan tabel lamaran atau dashboard analitik Applytics
- **Sertifikat (`src/images/certificates/`):**
  - `ccna-srwe.svg` -> sertifikat *CCNA: Switching, Routing, and Wireless Essentials*
  - `ccna-itn.svg` -> sertifikat *CCNA: Introduction to Networks*
  - `redhat-rh104.svg` -> sertifikat *Red Hat RH104 v9.1*

### Langkah penggantian (lihat juga [`src/images/README.md`](../src/images/README.md))
1. Siapkan gambar asli berformat `.webp` (disarankan, ukuran `< 200 KB`) atau `.png`, rasio **16:10**, resolusi minimal **1280 x 800**.
2. **Audit privasi sebelum menyimpan:** sensor/tutup nomor telepon, NPM, email pihak lain, token, dan nomor seri kredensial privat pada screenshot atau scan sertifikat.
3. Simpan gambar ke folder terkait dengan nama dasar yang sama (misalnya `src/images/projects/lintara.webp` dan `src/images/certificates/ccna-srwe.webp`).
4. Perbarui ekstensi import pada [`src/data/media.ts`](../src/data/media.ts) dari `.svg` ke `.webp` / `.png` (tetap pertahankan key slug/id pada `PROJECT_IMAGES` dan `CERTIFICATE_IMAGES`).
5. Hapus file `.svg` placeholder lama, lalu jalankan `pnpm test && pnpm build`. Label `"Placeholder drawing"` pada File Explorer preview dan cover halaman case study akan hilang otomatis ketika berkas bukan lagi `.svg`.

---

## 2. Item Tersisa dari `docs/TODO_LINKS.md` (Input Manual Pemilik)

Ringkasan item terbuka sebelum atau sesudah rilis (detail lengkap di [`docs/TODO_LINKS.md`](./TODO_LINKS.md)):

- [ ] **Konfirmasi chip SMA Negeri 8 Jakarta:** Chip `Mathematics & Natural Sciences` pada seksi `Education` (`src/data/projects.ts`) berasal dari contoh brief. Konfirmasi apakah ingin disimpan, diubah (mis. `IPA`), atau dikosongkan.
- [ ] **Environment Variable Opsional (`GITHUB_TOKEN`):** Tambahkan fine-grained read-only token (`read:user`) di **Vercel Dashboard -> Settings -> Environment Variables** (server-side saja, jangan pernah memakai prefix `NEXT_PUBLIC_`). Tanpa token, grafik kontribusi memakai mirror publik `github-contributions-api.jogruber.de`.
- [ ] **Avatar Monokrom (`public/images/avatar-mono.webp`):** Unggah foto headshot persegi (`>= 512x512`, latar gelap-netral) lalu isi `siteConfig.avatar = "/images/avatar-mono.webp"` di `src/data/site-config.ts`.
- [ ] **Ikon Browser (`icon.png` & `favicon.ico`):** Perbarui `src/app/icon.png` dan `src/app/favicon.ico` agar menampilkan monogram `ZK` (saat ini masih `AZ`).
- [ ] **Tautan Kredensial Sertifikat (`credentialUrl`):** Isi `credentialUrl` pada 3 entri sertifikat di `src/data/projects.ts` bila tautan Credly/NetAcad/Red Hat publik sudah tersedia.
- [ ] **Tautan Repositori & Demo Proyek:**
  - `PRJ-01` Lintara: ubah visibilitas repo menjadi publik lalu isi `repoUrl` di `src/data/projects.ts`.
  - `PRJ-03` ESP32 Smart Solar Tracker & BMS: publikasikan repo firmware + dokumentasi pinout lalu isi `repoUrl`.
  - `PRJ-04` Multimodal Accessibility Route (Group 11): konfirmasi izin tautan repo & live URL (`NTD`) sebelum dimasukkan.
  - `PRJ-05` Applytics: konfirmasi izin tautan repo publik dan status deployment (`ACTIVE` / `COMPLETED`).
  - `LAB-01`, `LAB-02`, `LAB-04`: tambahkan `repoUrl` bila repositori sudah publik.
- [ ] **Konfirmasi Fakta, Tanggal & CV PDF:**
  - Konfirmasi email publik (`zakialkhairi16@gmail.com`), tahun masuk UI (`2023` vs `2024`), periode Asisten Dosen *Matematika Lanjut*, serta status entri CV (IME FTUI, SMA Negeri 8 Jakarta, CCNA ITN, Red Hat RH104).
  - Perbarui `public/Muhammad_Zaki_Al_Khairi_CV_EN.pdf` agar memuat peran TA, Lintara, dan Finpro Kemjar (tanpa nomor telepon pribadi atau NPM).
  - Arsipkan atau perbarui `AGENTS.md` agar tidak bertentangan dengan token visual [`docs/FIGMA_TOKENS_EXTRACTED.md`](./FIGMA_TOKENS_EXTRACTED.md).
- [ ] **Tindak Lanjut Temuan Privasi (`C-1` di `docs/AUDIT_REPORT_V2.md`):** Selesaikan item di luar repositori kode sesuai catatan pemilik.

---

## 3. Verifikasi Build Lokal (Pra-Push)

- [x] `pnpm tsc --noEmit` lulus tanpa error.
- [x] `pnpm lint` lulus tanpa error atau warning.
- [x] `pnpm test` seluruh unit test lulus (termasuk guard anti-slop, privasi nomor telepon, catatan pendidikan UI + SMAN 8 Jakarta & 3 sertifikasi, mapping media 5 proyek + 3 sertifikat, 5 project slugs, dan 2 note slugs).
- [x] `pnpm build` lulus dan menghasilkan seluruh rute produksi:
  - `/`
  - `/projects`
  - `/projects/lintara`
  - `/projects/finpro-kemjar`
  - `/projects/esp32-smart-solar-tracker`
  - `/projects/multimodal-accessibility-route`
  - `/projects/applytics`
  - `/notes/pmtiles-maplibre-transit-maps`
  - `/notes/esp32-dual-core-freertos-solar-bms`
  - `/llms.txt`
  - `/index.md`
  - `/sitemap.xml`
  - `/robots.txt`
  - `/opengraph-image`

---

## 4. Smoke Test Pasca-Deploy (`https://zakialkhairi.vercel.app`)

Lakukan pengecekan berikut segera setelah deployment aktif di Vercel:

### A. HTTP Status, Header & Endpoint Agen AI
- [ ] `GET https://zakialkhairi.vercel.app/` -> HTTP `200`, side diagonal gutters, tipografi `Funnel Display` / `Funnel Sans`, Interactive Folders (`Projects` & `Certificates`), akordeon `Experience` & `Education` (UI + SMA Negeri 8 Jakarta), dan seluruh seksi tampil bersih di mode gelap dan terang.
- [ ] `GET https://zakialkhairi.vercel.app/projects` -> HTTP `200`, filter kategori (`All`, `Full-Stack`, `Systems & IoT`, `Security & AI`) bekerja.
- [ ] Seluruh 5 case study (`/projects/lintara`, `/projects/finpro-kemjar`, `/projects/esp32-smart-solar-tracker`, `/projects/multimodal-accessibility-route`, `/projects/applytics`) -> HTTP `200`, menampilkan cover image 16:10 dalam bingkai hairline, Metadata Bar, Context & Constraint, System Architecture, Key Decisions & Trade-offs, Current Status & Next Steps, serta navigasi Previous / Next Project.
- [ ] Kedua technical notes (`/notes/pmtiles-maplibre-transit-maps` dan `/notes/esp32-dual-core-freertos-solar-bms`) -> HTTP `200`, terhubung dari seksi Notes homepage dan kembali ke proyek terkait.
- [ ] `GET https://zakialkhairi.vercel.app/llms.txt` -> HTTP `200`, `Content-Type: text/plain; charset=utf-8`, memuat profil, fokus KP Juli 2027, 5 flagship projects + URL, 2 technical notes, labs, 3 sertifikasi (CCNA SRWE, CCNA ITN, Red Hat RH104), pendidikan (UI & SMA Negeri 8 Jakarta), stack, dan kontak publik tanpa nomor telepon atau NPM.
- [ ] `GET https://zakialkhairi.vercel.app/index.md` -> HTTP `200`, `Content-Type: text/markdown; charset=utf-8`, sinkron dengan halaman utama tanpa nomor telepon atau NPM.
- [ ] `GET https://zakialkhairi.vercel.app/sitemap.xml` -> HTTP `200`, XML valid memuat `/`, `/projects`, 5 `/projects/*`, dan 2 `/notes/*`.
- [ ] `GET https://zakialkhairi.vercel.app/robots.txt` -> HTTP `200`, `Allow: /` dan `Sitemap: https://zakialkhairi.vercel.app/sitemap.xml`.
- [ ] `GET https://zakialkhairi.vercel.app/opengraph-image` -> HTTP `200`, PNG `1200x630`, latar `#09090b`, garis diagonal halus di tepi kiri-kanan, bingkai hairline tengah, monogram `ZK`, nama, dan tagline terbaca tajam tanpa terpotong.
- [ ] Rute tidak valid (`/does-not-exist`) -> HTTP `404`.

### B. SEO, Schema & Social Preview
- [ ] View source `/` -> `<script type="application/ld+json">` valid `Person` schema (tanpa `telephone` atau NPM), `<meta property="og:image">` dan `<meta name="twitter:card" content="summary_large_image">` terpasang.
- [ ] View source `/projects/[slug]` & `/notes/[slug]` -> JSON-LD `CreativeWork` / `TechArticle` valid dan `<link rel="canonical">` mengarah ke `https://zakialkhairi.vercel.app/...`.
- [ ] Uji URL `https://zakialkhairi.vercel.app` di OpenGraph debugger (LinkedIn Post Inspector / OpenGraph.xyz) untuk memverifikasi kartu pratinjau `1200x630`.

### C. Interaksi, Viewport & Performa Live
- [ ] **Interactive Folders & File Explorer:** fan-out hover/focus bekerja, klik membuka modal `Details` / `Icons`, pencarian, sort, filter, preview, `Esc`, dan Back/Forward kembali ke `/` tanpa melempar keluar situs.
- [ ] **Education & Experience Accordion:** klik atau `Enter`/`Space` membuka/menutup detail sambil menjaga garis pohon dan coursework chips tetap sejajar (termasuk saat ukuran font browser diperbesar).
- [ ] **GitHub Heatmap Tooltip:** hover/tap menampilkan tooltip jumlah kontribusi harian; menekan `Esc`, scroll, atau tap di luar menutup tooltip.
- [ ] **Mobile `360px`–`390px` & Desktop `1440px`:** nol horizontal overflow, cover image dan tabel arsitektur di case study responsif, grafik GitHub tampil penuh, target sentuh `>= 44px`.
- [ ] **Command Palette (`⌘K` / `Ctrl+K`):** membuka Folders, Navigation (termasuk `Projects` & `Contact`), 5 Projects, 2 Notes, dan Actions; menutup explorer lebih dulu bila sedang terbuka.
- [ ] **Lighthouse pada URL live Vercel (Mobile & Desktop):** verifikasi Performance, Accessibility, Best Practices, dan SEO (target >= 95 di semua kategori, CLS = 0).

---

## 5. Langkah Deploy ke Vercel & Custom Domain

### Opsi A: Integrasi GitHub (Auto-Deploy dari `main`, sudah aktif)
1. Push commit rilis dan tag `v2.1.0` ke GitHub:
   ```bash
   git push origin main
   git push origin v2.1.0
   ```
2. Pantau build di **Vercel Dashboard -> Deployments** untuk project `zakialkhairi`.
3. Periksa **Settings -> Environment Variables**:
   - `GITHUB_TOKEN`: GitHub token read-only (`read:user`) untuk grafik kontribusi (opsional).
   - `NEXT_PUBLIC_SITE_URL`: `https://zakialkhairi.vercel.app` (ubah bila memakai custom domain).
4. Setelah mengubah environment variable, klik **Redeploy** pada deployment terbaru.

### Opsi B: Deploy Langsung via Vercel CLI
1. Login dan tautkan project bila belum:
   ```bash
   pnpm dlx vercel login
   pnpm dlx vercel link
   ```
2. Tambahkan environment variable (opsional):
   ```bash
   pnpm dlx vercel env add GITHUB_TOKEN production
   pnpm dlx vercel env add NEXT_PUBLIC_SITE_URL production
   ```
3. Deploy produksi:
   ```bash
   pnpm dlx vercel --prod
   ```

### Menghubungkan Custom Domain di Masa Depan
1. Buka **Vercel Dashboard -> Project `zakialkhairi` -> Settings -> Domains -> Add Domain**.
2. Pasang DNS record dari Vercel di registrar domain (`A` record `@` atau `CNAME` `www`).
3. Setelah TLS aktif, perbarui `NEXT_PUBLIC_SITE_URL` menjadi `https://<domain-baru>` lalu **Redeploy** agar canonical URL, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/index.md`, `/opengraph-image`, dan JSON-LD otomatis mengarah ke domain baru.
