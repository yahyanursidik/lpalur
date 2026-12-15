# NataAlur — Landing page `nataalur.my.id`

Website marketing NataAlur (Astro 7, SSG, tanpa framework UI). Terpisah dari aplikasi ERP Laravel.
Spesifikasi konten & desain: [`NataAlur_Landing_Page_Brief_v1.0.md`](NataAlur_Landing_Page_Brief_v1.0.md).

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # hasil statis di dist/
npm run preview    # uji hasil build
```

## Struktur

```text
assets-src/            File sumber logo & screenshot (bukan untuk dipublikasikan langsung)
scripts/prepare-assets.mjs  Membuat favicon, logo transparan, screenshot WebP, og-image
public/                Aset siap saji (favicon, og-image.png, robots.txt, site.webmanifest, assets/)
src/data/site.ts       Semua copy: fitur, alur kerja, FAQ, email kontak (sesuai naskah, cakupan v0.22.0)
src/components/        Header, Hero, DashboardPreview, ProcessMarquee, Modules (Fitur),
                       Workflow (penawaran → pembayaran), Industries (Alur kerja), FAQ, ContactCTA,
                       Footer, Icon, Scribble, MockShell
src/layouts/BaseLayout.astro  Meta SEO, OG, canonical, JSON-LD Organization
src/scripts/main.ts    Interaksi & animasi (mega menu, tab auto-advance, scroll-linked flow, form)
src/styles/            tokens.css (warna, tipografi, spacing) + global.css
```

## Mengganti aset

1. Taruh file baru di `assets-src/` dengan nama yang sama (`mark-source.webp`, `logo-horizontal-source.webp`, `profil-sku-desktop.png`, `profil-sku-ponsel.png`).
2. Jalankan `npm run assets`.
3. Saat file vektor (SVG) logo sudah tersedia, ganti `public/assets/logo-horizontal.webp` dan favicon dengan versi SVG.

## Formulir kontak

Salin `.env.example` menjadi `.env`:

- `PUBLIC_FORM_ENDPOINT` — opsional. Jika kosong, pesan dikirim lewat [FormSubmit](https://formsubmit.co) langsung ke `PUBLIC_CONTACT_EMAIL` (JavaScript memakai `https://formsubmit.co/ajax/<email>`, tanpa JavaScript memakai `https://formsubmit.co/<email>`).
- `PUBLIC_CONTACT_EMAIL` — email kontak sekaligus penerima pesan formulir; bawaan `natasolusi@proton.me`.

**Aktivasi FormSubmit (sekali saja):** kiriman pertama memicu email konfirmasi ke `natasolusi@proton.me`. Klik tautan aktivasinya; sebelum itu pesan belum diteruskan. Setelah aktif, FormSubmit memberi kode acak pengganti alamat email — isi `PUBLIC_FORM_ENDPOINT=https://formsubmit.co/ajax/<kode-acak>` di Vercel agar alamat email tidak terlihat di kode halaman, lalu build ulang.

Field yang dikirim: `nama`, `perusahaan`, `kontak`, `jenis_usaha`, `kebutuhan`, `persetujuan`, `sumber`, plus `_subject`, `_template=table`, dan `_replyto` (hanya bila kontak berupa email, sehingga email bisa langsung dibalas).

Proteksi sederhana di sisi peramban (`src/scripts/main.ts`):

- Honeypot `_honey` tersembunyi; bila terisi, kiriman diabaikan diam-diam.
- Jeda minimal 4 detik sejak halaman dibuka sebelum kiriman diproses.
- Pertanyaan hitungan acak (mis. `5 + 3`) yang wajib dijawab benar.
- Pesan dengan lebih dari satu tautan ditolak.
- Jeda 60 detik antar kiriman dari peramban yang sama.

Tanpa JavaScript, formulir tetap terkirim ke FormSubmit yang menampilkan reCAPTCHA-nya sendiri. Proteksi ini menyaring bot sederhana; penyaringan spam utama tetap di FormSubmit.

## Deployment

Build menghasilkan file statis di `dist/` — cocok untuk Cloudflare Pages, Netlify, atau Coolify (static site).

| Platform | Build command | Output |
| --- | --- | --- |
| Cloudflare Pages / Netlify | `npm run build` | `dist` |
| Coolify (Nixpacks/static) | `npm run build` | `dist` |

Setelah domain aktif: pastikan HTTPS, cek `https://nataalur.my.id/sitemap-index.xml` dan `/robots.txt`, lalu daftarkan sitemap di Google Search Console.

Domain utama adalah `nataalur.my.id` (tanpa www), sama dengan `site` di `astro.config.mjs`, canonical, dan sitemap. Di Vercel, jadikan domain ini primary dan alihkan `www.nataalur.my.id` ke sana.

Di Vercel, header keamanan (CSP, `nosniff`, Referrer-Policy, Permissions-Policy) dan `trailingSlash` sudah diatur di `vercel.json`. Untuk platform lain, pasang header yang sama dengan isi `vercel.json`. Kalau menambah layanan luar (font, analitik, formulir lain), tambahkan domainnya ke CSP.

## Prosedur pembaruan konten

- Teks fitur, alur kerja, FAQ, dan kontak: edit `src/data/site.ts`.
- Judul/hero/CTA: edit komponen terkait di `src/components/`.
- Mockup dashboard diberi label **"Ilustrasi tampilan — data contoh"**; screenshot aplikasi diberi label **data demo**. Pertahankan label ini sampai ada data produksi yang terverifikasi.
- Jangan menambahkan testimonial, logo pelanggan, angka hasil, atau harga paket tanpa bukti dan persetujuan. Logo pengguna ada di `clients` pada `src/data/site.ts` (sumber gambar di `assets-src/klien-*`).
- Halaman `/kebijakan-privasi` masih **draf** — tinjau sebelum publikasi.
