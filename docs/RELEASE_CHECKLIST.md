# RELEASE_CHECKLIST.md

> **Target Release:** `v2.0.0` (Phase R4B Production Release)
> **Owner:** Muhammad Zaki Al Khairi (`zakialkhairi`)
> **Production URL:** `https://zakialkhairi.vercel.app`

---

## 1. Item Tersisa dari `docs/TODO_LINKS.md` (Input Manual Pemilik)

Ringkasan item yang masih memerlukan tindakan atau konfirmasi manual dari Zaki (detail lengkap tetap di [`docs/TODO_LINKS.md`](./TODO_LINKS.md)):

- [ ] **Environment Variable Opsional (`GITHUB_TOKEN`):** Tambahkan fine-grained read-only token (`read:user`) di **Vercel Dashboard -> Settings -> Environment Variables** (server-side saja, jangan pernah pakai prefix `NEXT_PUBLIC_`). Tanpa token, grafik kontribusi otomatis menggunakan mirror publik `github-contributions-api.jogruber.de`.
- [ ] **Avatar Monokrom (`public/images/avatar-mono.webp`):** Unggah foto headshot persegi (`>= 512x512`, latar gelap-netral) ke `public/images/avatar-mono.webp`, lalu isi `siteConfig.avatar = "/images/avatar-mono.webp"` di `src/data/site-config.ts`.
- [ ] **Ikon Browser (`icon.png` & `favicon.ico`):** Perbarui `src/app/icon.png` dan `src/app/favicon.ico` agar menampilkan monogram `ZK` (saat ini masih `AZ`).
- [ ] **Tautan Repositori & Demo Proyek:**
  - `PRJ-01` Lintara: ubah visibilitas repo menjadi publik, lalu isi `repoUrl` di `src/data/projects.ts`.
  - `PRJ-03` ESP32 Smart Solar Tracker & BMS: publikasikan repo firmware + dokumentasi pinout, lalu isi `repoUrl`.
  - `PRJ-04` Multimodal Accessibility Route (Group 11): konfirmasi izin tautan repo & live URL (`NTD`) sebelum dimasukkan.
  - `PRJ-05` Applytics: konfirmasi izin tautan repo publik dan status deployment (`ACTIVE` / `COMPLETED`).
  - `LAB-01`, `LAB-02`, `LAB-04`: tambahkan `repoUrl` bila repositori sudah publik.
- [ ] **Konfirmasi Fakta, Tanggal & CV PDF:**
  - Konfirmasi email publik (`zakialkhairi16@gmail.com`), tahun masuk UI (`2023` vs `2024`), periode Asisten Dosen *Matematika Lanjut*, tautan badge Credly/NetAcad CCNA SRWE, dan status penyimpanan/penghapusan entri CV (IME FTUI, SMA Negeri 8 Jakarta, CCNA ITN, Red Hat RH104).
  - Perbarui `public/Muhammad_Zaki_Al_Khairi_CV_EN.pdf` agar memuat peran TA, Lintara, dan Finpro Kemjar (tetap tanpa nomor telepon pribadi atau NPM).
  - Arsipkan atau perbarui `AGENTS.md` agar tidak bertentangan dengan token visual `docs/FIGMA_TOKENS_EXTRACTED.md`.
- [ ] **Tindak Lanjut Temuan Privasi (`C-1` di `docs/AUDIT_REPORT_V2.md`):** Selesaikan item di luar repositori kode sesuai catatan pemilik.

---

## 2. Verifikasi Build Lokal (Pra-Push)

Jalankan sebelum push `v2.0.0`:

- [x] `pnpm tsc --noEmit` lulus tanpa error.
- [x] `pnpm lint` lulus tanpa error atau warning.
- [x] `pnpm test` seluruh unit test lulus (termasuk guard anti-slop, privasi nomor telepon, 5 project slugs, dan 2 note slugs).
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

## 3. Smoke Test Pasca-Deploy (`https://zakialkhairi.vercel.app`)

Lakukan pengecekan berikut segera setelah deployment `v2.0.0` aktif di Vercel:

### A. HTTP Status, Header & Endpoint Agen AI
- [ ] `GET https://zakialkhairi.vercel.app/` -> HTTP `200`, seluruh seksi (Hero, Overview, About, GitHub Contributions, Stack, Projects, Labs, Experience, Education, Certifications, Notes, Contact) tampil lengkap di mode gelap dan terang.
- [ ] `GET https://zakialkhairi.vercel.app/projects` -> HTTP `200`, filter kategori (`All`, `Full-Stack`, `Systems & IoT`, `Security & AI`) bekerja.
- [ ] Seluruh 5 case study (`/projects/lintara`, `/projects/finpro-kemjar`, `/projects/esp32-smart-solar-tracker`, `/projects/multimodal-accessibility-route`, `/projects/applytics`) -> HTTP `200`, memuat Overview & Metadata Bar, Context & Problem, System Architecture, Key Decisions & Trade-offs, Status & Next Steps, serta navigasi Previous / Next Project.
- [ ] Kedua technical notes (`/notes/pmtiles-maplibre-transit-maps` dan `/notes/esp32-dual-core-freertos-solar-bms`) -> HTTP `200`, terhubung dari seksi Notes homepage dan kembali ke proyek terkait (`Lintara` & `ESP32 Smart Solar Tracker & BMS`).
- [ ] `GET https://zakialkhairi.vercel.app/llms.txt` -> HTTP `200`, `Content-Type: text/plain; charset=utf-8`, memuat profil, target KP Juli 2027, 5 flagship projects, 2 technical notes, labs, stack, pengalaman/pendidikan/sertifikasi, dan tautan publik tanpa nomor telepon atau NPM.
- [ ] `GET https://zakialkhairi.vercel.app/index.md` -> HTTP `200`, `Content-Type: text/markdown; charset=utf-8`, sinkron dengan isi homepage tanpa nomor telepon atau NPM.
- [ ] `GET https://zakialkhairi.vercel.app/sitemap.xml` -> HTTP `200`, memuat `/`, `/projects`, 5 `/projects/*`, dan 2 `/notes/*` dengan base URL produksi.
- [ ] `GET https://zakialkhairi.vercel.app/robots.txt` -> HTTP `200`, `Allow: /` dan `Sitemap: https://zakialkhairi.vercel.app/sitemap.xml`.
- [ ] `GET https://zakialkhairi.vercel.app/opengraph-image` -> HTTP `200`, PNG `1200x630`, latar `#09090b`, bingkai hairline tipis, strip diagonal tipis di atas dan bawah, monogram `ZK`, nama, dan tagline terbaca tajam tanpa terpotong.
- [ ] Rute tidak valid (`/does-not-exist`) -> HTTP `404` dengan halaman not-found bersih.

### B. SEO, Schema & Social Preview
- [ ] View source `/` -> `<script type="application/ld+json">` valid `Person` schema (tanpa `telephone` atau NPM), `<meta property="og:image">` dan `<meta name="twitter:card" content="summary_large_image">` terpasang.
- [ ] View source `/projects/[slug]` & `/notes/[slug]` -> JSON-LD `CreativeWork` / `TechArticle` valid dan `<link rel="canonical">` mengarah ke `https://zakialkhairi.vercel.app/...`.
- [ ] Uji URL `https://zakialkhairi.vercel.app` di OpenGraph debugger (LinkedIn Post Inspector / OpenGraph.xyz) untuk memastikan kartu pratinjau `1200x630` tampil benar.

### C. Viewport, Aksesibilitas & Performa Live
- [ ] **Mobile `360px`–`390px` & Desktop `1440px`:** nol horizontal overflow, tabel arsitektur di case study tidak memotong layar, grafik GitHub tampil penuh, semua tombol/tautan nyaman disentuh (`>= 44px`).
- [ ] **Command Palette (`⌘K` / `Ctrl+K`):** terbuka lewat shortcut & tombol search, menampilkan 5 proyek dan 2 technical notes baru, `Esc` menutup dan mengembalikan fokus.
- [ ] **Theme & Reduced Motion:** mode gelap/terang menjaga kontras >= 4.5:1; `prefers-reduced-motion` mematikan geser dan parallax.
- [ ] **Lighthouse pada URL live Vercel (Mobile & Desktop):** verifikasi Performance, Accessibility, Best Practices, dan SEO (target >= 95 di semua kategori, CLS = 0).

---

## 4. Langkah Deploy ke Vercel & Custom Domain

### Opsi A: Integrasi GitHub (Auto-Deploy dari `main`, sudah aktif)
1. Push commit rilis dan tag `v2.0.0` ke GitHub:
   ```bash
   git push origin main
   git push origin v2.0.0
   ```
2. Pantau status build di **Vercel Dashboard -> Deployments** untuk project `zakialkhairi`.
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
