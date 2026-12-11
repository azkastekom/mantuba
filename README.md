# Mantuba.com

**Mendekatkan Buku, Membuka Pengetahuan.** Ringkasan buku Manhaj Tugas Baca (Mantuba) KAMMI, gratis untuk kader dan umum.

Situs statis (Astro 6). Isi setiap buku ada di satu berkas Markdown di `src/content/buku/`. Pembaca tidak perlu login. Admin mengunggah dan menyunting konten di `/admin` (Decap CMS).

## Halaman

| URL | Isi |
|---|---|
| `/` | Beranda: logo, tagline, pengantar, jenjang AB1–AB3 dengan progres, rekomendasi, "lanjutkan membaca" |
| `/mulai/` | Cara memakai situs dan urutan baca |
| `/kurikulum/`, `/kurikulum/ab1/` … `/ab3/` | Urutan buku per jenjang, status **Tersedia** / **Segera** |
| `/katalog/` | Pencarian + filter jenjang, wajib/tambahan, topik, hanya tersedia (filter tersimpan di URL) |
| `/buku/<slug>/` | Identitas, ringkasan, poin penting, relevansi, refleksi, penyusun & editor, ajakan baca buku asli, lapor kesalahan, tandai dibaca |
| `/tentang/` | Misi, hak cipta & jalur keberatan, privasi, kontak |
| `/ruang-aktivis/` | Halaman "segera hadir" |
| `/admin/` | Panel admin (lihat [docs/ADMIN.md](docs/ADMIN.md)) |

Fitur lain: mode terang/gelap, mobile-first, tanpa webfont (hemat kuota), PWA (bisa dipasang di HP, cache offline dasar), penanda "sudah dibaca" di perangkat (localStorage), sitemap, robots, Open Graph, sampul tipografi otomatis.

## Menjalankan

Butuh Node.js ≥ 22.12.

```bash
npm install
npm run dev        # http://localhost:4321
npm test           # build + cek semua tautan internal
npm run build      # hasil di dist/
```

Menyunting konten lewat admin di komputer sendiri (tanpa login): jalankan `npm run cms` dan `npm run dev` bersamaan, lalu buka `http://localhost:4321/admin/`.

## Menambah / menerbitkan ringkasan

1. Lewat `/admin` → **Buku & Ringkasan**, atau salin `src/content/buku/_TEMPLAT.md`.
2. Isi ringkasan, poin penting, relevansi, pertanyaan refleksi, penyusun, editor.
3. Ubah `status` menjadi `tersedia`. Buku hanya tampil sebagai ringkasan bila status `tersedia` **dan** isi ringkasan tidak kosong; selain itu tampil "Segera".

> Aturan konten: ringkasan hanya ditulis dan diperiksa manusia dari buku aslinya. Tidak ada unggahan PDF buku. Sampul asli hanya bila `izin_sampul: true`.

## Pengaturan

`src/data/site.json` (atau `/admin` → Pengaturan Situs): nomor WhatsApp / formulir pelaporan, email, Instagram, dan `daftar_disahkan`. Selama `daftar_disahkan` = `false`, banner "Versi pratinjau" tampil di atas situs.

## Deploy

Lihat [docs/DEPLOY.md](docs/DEPLOY.md). Ringkasnya: Netlify (disarankan, karena login admin Google lewat Netlify Identity), build `npm run build`, folder `dist`, env `SITE_URL=https://mantuba.com`.

Dokumen lain: [docs/DECISIONS.md](docs/DECISIONS.md).
