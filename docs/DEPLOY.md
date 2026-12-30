# Deploy

Pembagian peran:

- **Vercel** = frontend publik (situs pembaca, berkas statis `dist/`).
- **Server sendiri** = penyimpanan + backend: konten Markdown (git), gambar unggahan, akun admin (`server-data/`), panel `/admin`, API admin, dan build. Setiap konten disimpan di panel → server membangun ulang `dist/` → otomatis mengirimnya ke Vercel (`vercel deploy --prod`).

Server Node butuh **Node.js ≥ 22.12** dan git. Tidak butuh database.

## Server sendiri / VPS (disarankan)

```bash
git clone <repo> mantuba && cd mantuba
npm ci
npm run build
npm run admin -- tambah email@contoh.com "Nama Admin" admin   # catat sandi awal
PORT=4330 npm start                                            # http://127.0.0.1:4330, admin di /admin/
```

Jalankan permanen dengan pm2 atau systemd, contoh pm2:

```bash
PORT=4330 SITE_URL=https://mantuba.com pm2 start server/index.mjs --name mantuba --time
pm2 save
```

Lalu pasang reverse proxy HTTPS (Caddy/Nginx) ke `127.0.0.1:4330`, atau Cloudflare Tunnel. Contoh Caddy:

```
mantuba.com {
  reverse_proxy 127.0.0.1:4330
}
```

### Variabel lingkungan

| Variabel | Bawaan | Fungsi |
|---|---|---|
| `PORT`, `HOST` | `4330`, `127.0.0.1` | Alamat server |
| `SITE_URL` | `https://mantuba.com` | Canonical, sitemap, Open Graph |
| `GOOGLE_CLIENT_ID` | kosong | Aktifkan login Google di `/admin` |
| `MANTUBA_DATA` | `./server-data` | Akun admin, kunci sesi, sampah. **Cadangkan folder ini** |
| `SESSION_SECRET` | otomatis | Kunci tanda tangan sesi (dibuat sekali di `server-data/session-secret`) |
| `COOKIE_SECURE` | otomatis | Paksa cookie Secure (`1`) bila proxy tidak mengirim `X-Forwarded-Proto` |
| `AUTO_BUILD`, `GIT_COMMIT` | `1`, `1` | Matikan build otomatis / commit otomatis dengan `0` |
| `VERCEL_TOKEN` | kosong | Token akun Vercel. Bila diisi, tiap build berhasil langsung dikirim ke Vercel (produksi) |
| `VERCEL_PROJECT` | `mantuba` | Nama proyek Vercel (dibuat otomatis bila belum ada) |
| `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` | kosong | Alternatif: pakai ID proyek yang sudah ada (keduanya harus diisi) |
| `VERCEL_SCOPE` | kosong | Slug tim Vercel bila proyek ada di tim, bukan akun pribadi |
| `ADMIN_URL` | kosong | Alamat publik server backend, mis. `https://admin.mantuba.com`; `/admin` di domain Vercel diarahkan ke sini |

## Migrasi ke server lain

1. Di server lama: `git log` sudah berisi semua perubahan konten (commit otomatis dari panel admin). Push ke GitHub atau salin seluruh folder.
2. Salin juga `server-data/` (akun admin + kunci sesi) dan `public/images/uploads/` bila belum ikut di git.
3. Di server baru ikuti langkah di atas. Akun lama tetap berlaku.

## Frontend di Vercel

1. Buat token di <https://vercel.com/account/tokens> (scope: akun/tim pemilik proyek).
2. Isi di server, lalu restart:
   ```bash
   VERCEL_TOKEN=... VERCEL_PROJECT=mantuba ADMIN_URL=https://admin.mantuba.com \
     pm2 restart mantuba --update-env && pm2 save
   ```
3. Di panel admin → Pengaturan situs → **Bangun ulang sekarang**. Status & URL Vercel tampil di kartu "Pembaruan situs"; log lengkap di "Lihat log" (token disamarkan).
4. Pasang domain publik (mis. `mantuba.com`) di Vercel → Project → Domains. Server backend cukup punya subdomain sendiri (mis. `admin.mantuba.com`) lewat Caddy/Nginx atau Cloudflare Tunnel bernama — jangan quick tunnel `trycloudflare.com` karena alamatnya berubah tiap restart.

Vercel hanya menyajikan `dist/` apa adanya (`framework: null`, tanpa build ulang di Vercel); `vercel.json` dibuat otomatis berisi header cache `/_astro/*`, `trailingSlash`, dan redirect `/admin`. Bila Vercel gagal, situs di server tetap terbarui dan panel menandai "Kirim ke Vercel gagal".

## Checklist sebelum rilis

- [ ] Daftar buku disahkan → centang di Pengaturan situs (banner "Versi pratinjau" hilang).
- [ ] Minimal 2 ringkasan final sudah diperiksa dan terbit.
- [ ] Kontak pelaporan (WhatsApp/formulir) dan email terisi.
- [ ] Donasi: isi rekening/QRIS/tautan lalu aktifkan.
- [ ] Setujui teks Mulai dari Sini, Hak cipta, dan Privasi (masih bertanda draf).
- [ ] Domain aktif dengan HTTPS; ganti sandi awal admin.
- [ ] `npm test` lulus.
