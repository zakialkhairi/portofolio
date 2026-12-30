# RELEASE_CHECKLIST.md

> **Target Release:** `v2.2.0` (tag `v2.0.0` dan `v2.1.0` sudah dipublikasikan di `origin` untuk rilis lama, jangan ditimpa)
> **Owner:** Muhammad Zaki Al Khairi (`zakialkhairi`)
> **Production URL:** `https://zakialkhairi.vercel.app`

---

## 1. Panduan Mengganti Placeholder Gambar (`src/images/`) Sebelum `vercel --prod`

Saat ini 3 preview proyek di `src/images/projects/` masih berupa gambar skematis `.svg` (ditampilkan di Interactive Folder, File Explorer preview, dan cover halaman `/projects/[slug]` dengan label `Placeholder drawing`).

### Daftar file placeholder
- **Proyek (`src/images/projects/`):**
  - `finpro-kemjar.svg` -> tampilan portal atau perbandingan handler vulnerable vs patched
  - `esp32-solar-bms.svg` -> foto rakitan hardware ESP32 + servo/LCD atau diagram blok sistem
  - `multimodal-route.svg` -> screenshot hasil pencarian rute dengan skor aksesibilitas

### Langkah penggantian (lihat juga [`src/images/README.md`](../src/images/README.md))
1. Siapkan gambar asli berformat `.webp` (disarankan, ukuran `< 200 KB`) atau `.png`, rasio **16:10**, resolusi minimal **1280 x 800**.
2. **Audit privasi sebelum menyimpan:** sensor/tutup nomor telepon, NPM, email pihak lain, token, dan nomor seri kredensial privat pada screenshot atau scan sertifikat.
3. Simpan gambar ke folder terkait dengan nama dasar yang sama (misalnya `src/images/projects/finpro-kemjar.webp`).
4. Perbarui ekstensi import pada [`src/data/media.ts`](../src/data/media.ts) dari `.svg` ke `.webp` / `.png` (tetap pertahankan key slug/id pada `PROJECT_IMAGES` dan `CERTIFICATE_IMAGES`).
5. Hapus file `.svg` placeholder lama, lalu jalankan `pnpm test && pnpm build`. Label `"Placeholder drawing"` pada File Explorer preview dan cover halaman case study akan hilang otomatis ketika berkas bukan lagi `.svg`.

---

## 2. Item Tersisa dari `docs/TODO_LINKS.md` (Input Manual Pemilik)

Ringkasan item terbuka sebelum atau sesudah rilis (detail lengkap di [`docs/TODO_LINKS.md`](./TODO_LINKS.md)):

- [ ] **Konfirmasi chip SMA Negeri 8 Jakarta:** Chip `Mathematics & Natural Sciences` pada seksi `Education` (`src/data/projects.ts`) berasal dari contoh brief. Konfirmasi apakah ingin disimpan, diubah (mis. `IPA`), atau dikosongkan.
- [ ] **Environment Variable Opsional (`GITHUB_TOKEN`):** Tambahkan fine-grained read-only token (`read:user`) di **Vercel Dashboard -> Settings -> Environment Variables** (server-side saja, jangan pernah memakai prefix `NEXT_PUBLIC_`). Tanpa token, grafik kontribusi memakai mirror publik `github-contributions-api.jogruber.de`.
- [ ] **Avatar Monokrom (`public/images/avatar-mono.webp`):** Unggah foto headshot persegi (`>= 512x512`, latar gelap-netral) lalu isi `siteConfig.avatar = "/images/avatar-mono.webp"` di `src/data/site-config.ts`.
- [x] **Ikon Browser:** `public/favicon-light.png` dan `public/favicon-dark.png` menampilkan logo ZK.
- [ ] **Tautan Kredensial Sertifikat (`credentialUrl`):** Isi `credentialUrl` pada 3 entri sertifikat di `src/data/projects.ts` bila tautan Credly/NetAcad/Red Hat publik sudah tersedia.
- [ ] **Tautan Repositori & Demo Proyek:**
  - `PRJ-01` Lintara: ubah visibilitas repo menjadi publik lalu isi `repoUrl` di `src/data/projects.ts`.
  - `PRJ-03` ESP32 Smart Solar Tracker & BMS: publikasikan repo firmware + dokumentasi pinout lalu isi `repoUrl`.
  - `PRJ-04` NTD (Group 11): konfirmasi izin tautan repo & live URL sebelum dimasukkan.
  - `LAB-01`: tambahkan `repoUrl` bila repositori sudah publik.
- [ ] **Konfirmasi Fakta, Tanggal & CV PDF:**
  - Konfirmasi email publik (`zakialkhairi16@gmail.com`), tahun masuk UI (`2023` vs `2024`), periode Asisten Dosen *Matematika Lanjut*, serta status entri CV (IME FTUI, SMA Negeri 8 Jakarta, CCNA ITN, Red Hat RH104).
  - Perbarui `public/Muhammad_Zaki_Al_Khairi_CV_EN.pdf` agar memuat peran TA, Lintara, dan Finpro Kemjar (tanpa nomor telepon pribadi atau NPM).
  - Arsipkan atau perbarui `AGENTS.md` agar tidak bertentangan dengan token visual [`docs/FIGMA_TOKENS_EXTRACTED.md`](./FIGMA_TOKENS_EXTRACTED.md).
- [ ] **Tindak Lanjut Temuan Privasi (`C-1` di `docs/AUDIT_REPORT_V2.md`):** Selesaikan item di luar repositori kode sesuai catatan pemilik.

---

## 3. Verifikasi Build Lokal (Pra-Push)

- [x] `pnpm tsc --noEmit` lulus tanpa error.
- [x] `pnpm lint` lulus tanpa error atau warning.
- [x] `pnpm test` seluruh unit test lulus (termasuk guard anti-slop, privasi nomor telepon, catatan pendidikan UI + SMAN 8 Jakarta & 3 sertifikasi, mapping media 4 proyek + 3 sertifikat, 4 project slugs, dan 2 note slugs).
- [x] `pnpm build` lulus dan menghasilkan seluruh rute produksi:
  - `/`
  - `/projects`
  - `/projects/lintara`
  - `/projects/finpro-kemjar`
  - `/projects/esp32-smart-solar-tracker`
  - `/projects/ntd`
  - `/notes/pmtiles-maplibre-transit-maps`
  - `/notes/esp32-dual-core-freertos-solar-bms`
  - `/llms.txt`
  - `/index.md`
  - `/sitemap.xml`
  - `/robots.txt`
  - `/opengraph-image`

---

## 4. Smoke Test 10 Poin (`https://zakialkhairi.vercel.app`)

Jalankan setelah status deployment di Vercel menjadi `Ready`.

1. [ ] **Favicon di tab browser.** Tema browser gelap: logo putih. Tema terang: logo hitam. Bila yang lama masih muncul, buka jendela privat.
2. [ ] **Hero magnetic.** Di desktop, teks status condong mengikuti mouse dan kembali ke tengah saat mouse keluar. Di HP teksnya diam.
3. [ ] **Ikon stack.** Semua logo tampil dan terbaca di tema gelap dan terang.
4. [ ] **Folder dan File Explorer.** Hover membuka kipas gambar. Klik membuka jendela. `Details` dan `Icons` sama-sama berisi 6 proyek dan 3 sertifikat. `Esc` dan tombol Back menutupnya tanpa keluar dari halaman utama.
5. [ ] **`⌘K` / `Ctrl+K`.** Cari `ntd`, tekan `Enter`, halaman NTD terbuka. Saat explorer terbuka, `⌘K` menutup explorer lebih dulu.
6. [ ] **Case study.** `/projects/ntd`, `/projects/lintara`, `/projects/finpro-kemjar`, dan `/projects/esp32-smart-solar-tracker` tampil lengkap dari cover sampai Prev / Next Project.
7. [ ] **Mobile 390px.** Tidak ada scroll mendatar di `/`, `/projects`, dan `/projects/ntd`. `Home` dan `Projects` tetap di tengah.
8. [ ] **Contact.** Email, GitHub, dan LinkedIn membuka tujuan yang benar. Tidak ada footer kredit maupun tautan di pojok kanan bawah.
9. [ ] **Pratinjau tautan.** `/opengraph-image` menampilkan logo heksagon, nama, dan `Computer Engineering, Universitas Indonesia`. Uji `/` dan `/projects/ntd` di LinkedIn Post Inspector.
10. [ ] **Keluaran mesin.** Perintah di bawah mencetak `200` untuk semua alamat, `308` untuk alamat lama NTD, dan `404` untuk `/nope`.

```bash
for p in / /projects /projects/lintara /projects/finpro-kemjar /projects/esp32-smart-solar-tracker /projects/ntd \
  /notes/pmtiles-maplibre-transit-maps /notes/esp32-dual-core-freertos-solar-bms \
  /llms.txt /index.md /sitemap.xml /robots.txt /opengraph-image /favicon.ico \
  /projects/multimodal-accessibility-route /nope; do
  curl -s -o /dev/null -w "%{http_code} $p\n" "https://zakialkhairi.vercel.app$p"
done
```

Bila salah satu poin gagal, buka **Vercel Dashboard -> Deployments**, pilih deployment sebelumnya, lalu **Instant Rollback**.

---

## 5. Langkah Deploy ke Vercel & Custom Domain

### Opsi A: Integrasi GitHub (Auto-Deploy dari `main`, sudah aktif)
1. Push commit rilis dan tag `v2.2.0` ke GitHub:
   ```bash
   git push origin main
   git push origin v2.2.0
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
