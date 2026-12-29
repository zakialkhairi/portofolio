# RELEASE_CHECKLIST.md

> **Target Release:** `v1.0.0` (Phase 5 Production Release)
> **Owner:** Muhammad Zaki Al Khairi (`zakialkhairi`)
> **Production URL:** `https://zakialkhairi.vercel.app`

---

## 1. Item yang Masih Terbuka

Semua tautan, aset, dan fakta yang menunggu konfirmasi ada di [`docs/TODO_LINKS.md`](./TODO_LINKS.md). Daftarnya tidak diulang di sini agar tidak ada dua versi.

---

## 2. Smoke Test Pra-Launch

Jalankan verifikasi berikut pada build produksi lokal (`pnpm build && pnpm start`) dan setelah deploy live di Vercel:

### Build, Tipe & Tes Otomatis
- [ ] `pnpm tsc --noEmit` lulus tanpa error.
- [ ] `pnpm lint` lulus tanpa error atau warning baru.
- [ ] `pnpm test` seluruh unit test lulus.
- [ ] `pnpm build` lulus dan menghasilkan rute statis:
  - `/`
  - `/projects`
  - `/projects/lintara`
  - `/projects/finpro-kemjar`
  - `/projects/esp32-smart-solar-tracker`
  - `/projects/multimodal-accessibility-route`
  - `/projects/applytics`
  - `/notes/pmtiles-maplibre-lintara`
  - `/notes/sqli-idor-finpro-kemjar`
  - `/llms.txt`
  - `/index.md`
  - `/sitemap.xml`
  - `/robots.txt`
  - `/opengraph-image`

### Route, SEO & Agent Docs
- [ ] `GET /llms.txt` -> HTTP 200, `Content-Type: text/plain; charset=utf-8`, seluruh tautan memakai format Markdown `[Label](URL)`, bebas nomor telepon pribadi.
- [ ] `GET /index.md` -> HTTP 200, `Content-Type: text/markdown; charset=utf-8`, konsisten dengan `src/data/projects.ts` dan `src/data/notes.ts`, bebas nomor telepon pribadi.
- [ ] `GET /sitemap.xml` -> HTTP 200, XML valid memuat `/`, `/projects`, 5 `/projects/*`, dan 2 `/notes/*`.
- [ ] `GET /robots.txt` -> HTTP 200, `Allow: /` dan mengarah ke `Sitemap: https://zakialkhairi.vercel.app/sitemap.xml`.
- [ ] `GET /opengraph-image` -> HTTP 200, PNG `1200x630`, latar `#09090b`, hairline frame + crosshair CAD, teks terbaca tajam tanpa terpotong.
- [ ] View source `/` -> `<script type="application/ld+json">` valid `Person` schema (tanpa `telephone`), `<meta property="og:image">` dan `<meta name="twitter:card" content="summary_large_image">` terpasang.
- [ ] Alamat tidak valid (mis. `/does-not-exist`) -> HTTP 404 dengan halaman `ERR_404 // SHEET_NOT_FOUND`.

### Viewport, Interaksi & Aksesibilitas
- [ ] **Mobile `390px` & Desktop `1440px`:** nol horizontal overflow (`scrollWidth <= innerWidth`), gelap dan terang terbaca jelas, semua tombol/tautan >= `44px`.
- [ ] **Command Palette (`⌘K` / `Ctrl+K`):** terbuka lewat shortcut dan tombol search, tidak tertutup menu mobile bila menu sedang terbuka, panah atas/bawah, Enter, dan `Esc` bekerja dan mengembalikan fokus.
- [ ] **Intro `FIG_001`:** muncul sekali per sesi, tombol `SKIP [ESC]` dan tombol `Escape` menutup seketika, tidak menghalangi interaksi setelah selesai, dan dilewati otomatis pada `prefers-reduced-motion: reduce`.
- [ ] **Ambient FX:** default `OFF` saat load pertama (nol `<canvas>` di DOM dan nol `requestAnimationFrame` aktif); `SNOW / RAIN / SAND`, `SPD`, `WIPE`, dan `SFX` hanya aktif saat dipilih pengunjung.
- [ ] **Lighthouse (pada URL live Vercel):** cek Mobile & Desktop untuk Performance, Accessibility, Best Practices, dan SEO (target >= 95 di semua kategori).

---

## 3. Langkah Deploy ke Vercel & Custom Domain

### Opsi A: Integrasi GitHub (Auto-Deploy dari `main`, sudah aktif)
1. Push commit rilis dan tag ke GitHub:
   ```bash
   git push origin main
   git push origin v1.0.0
   ```
2. Pantau status build di **Vercel Dashboard -> Deployments** untuk project `zakialkhairi`.
3. Pastikan environment variables terpasang di **Settings -> Environment Variables**:
   - `GITHUB_TOKEN`: GitHub token read-only (`read:user`) untuk CAD Heatmap live.
   - `NEXT_PUBLIC_SITE_URL`: `https://zakialkhairi.vercel.app` (ubah ketika memakai custom domain).
4. Setelah menambah atau mengubah environment variable, klik **Redeploy** pada deployment terbaru.

### Opsi B: Deploy Langsung via Vercel CLI
1. Install dan login bila belum:
   ```bash
   pnpm dlx vercel login
   pnpm dlx vercel link
   ```
2. Sinkronkan atau tambahkan environment variable lewat CLI:
   ```bash
   pnpm dlx vercel env add GITHUB_TOKEN production
   pnpm dlx vercel env add NEXT_PUBLIC_SITE_URL production
   ```
3. Deploy produksi:
   ```bash
   pnpm dlx vercel --prod
   ```

### Menghubungkan Custom Domain di Masa Depan
1. Buka **Vercel Dashboard -> Project `zakialkhairi` -> Settings -> Domains -> Add Domain** (mis. `zakialkhairi.dev` atau `zakialkhairi.com`).
2. Tambahkan DNS record yang diberikan Vercel di registrar domain (umumnya `A` record `@` -> IP Vercel untuk apex domain, dan `CNAME` `www` -> `cname.vercel-dns.com`).
3. Tunggu sertifikat TLS/HTTPS diterbitkan otomatis oleh Vercel, lalu set apex atau `www` sebagai domain utama dengan redirect 308 dari varian lainnya.
4. Perbarui environment variable `NEXT_PUBLIC_SITE_URL` di Vercel menjadi `https://<domain-baru>` lalu **Redeploy** agar canonical URL, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/index.md`, `og:image`, dan JSON-LD otomatis mengarah ke domain baru.
