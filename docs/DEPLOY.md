# Deploy

## Netlify (disarankan)

1. Netlify → **Add new site → Import from Git** → pilih repo `mantuba`.
2. Build command `npm run build`, publish directory `dist` (sudah di `netlify.toml`).
3. **Environment variables**: `SITE_URL` = `https://mantuba.com` (domain final).
4. **Domain management** → tambahkan domain, arahkan DNS sesuai petunjuk Netlify. HTTPS (Let's Encrypt) aktif otomatis.
5. Aktifkan admin: ikuti `ADMIN.md`.

Paket gratis Netlify cukup untuk situs statis ini; cek batas terbaru di situs Netlify.

## Checklist sebelum rilis 20 Desember 2026

- [ ] Daftar buku disahkan Salman Al Farisi → perbarui berkas di `src/content/buku/` (jenjang, urutan, wajib/tambahan), set `daftar_disahkan: true`.
- [ ] Minimal 2 ringkasan final sudah diperiksa → `status: tersedia`.
- [ ] Isi kontak pelaporan (WhatsApp/formulir) dan email di Pengaturan Situs.
- [ ] Setujui teks Mulai dari Sini, Hak cipta, dan Privasi (saat ini bertanda draf) lalu hapus catatan draf.
- [ ] Domain aktif dengan HTTPS.
- [ ] `npm test` lulus (0 tautan rusak).
