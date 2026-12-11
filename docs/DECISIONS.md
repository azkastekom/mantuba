# Keputusan & asumsi (v1)

| Tanggal | Keputusan | Alasan |
|---|---|---|
| 2026-12-11 | Ikuti `Brief-Build-Mantuba-v1.md`: situs statis, tanpa login pembaca, tanpa database | Brief menyatakan berlaku di atas dokumen riset; rilis 9 hari lagi |
| 2026-12-11 | Permintaan "login Google + menu admin untuk upload konten" dipenuhi lewat **Decap CMS di `/admin`** dengan login Netlify Identity (Google) | Tetap statis sesuai brief, tetapi admin bisa unggah/sunting konten tanpa menyentuh kode. Login pembaca (akun, progres lintas perangkat) ditunda ke tahap berikutnya sesuai brief |
| 2026-12-11 | Astro 6.4.8 (bukan 7.x) | Astro 7 butuh Node ≥ 22.23.4; Astro 6 stabil dan cukup untuk Node 22.12+ |
| 2026-12-11 | Tanpa webfont, tanpa framework CSS, tanpa JS framework | Ringan di koneksi lambat; JS hanya untuk tema, menu, filter, progres |
| 2026-12-11 | 44 judul diambil dari "Versi A" di dokumen riset, semua `status: segera`, tanpa isi ringkasan; penulis AB2/AB3 dikosongkan; `kategori` (wajib/tambahan) kosong = "Belum ditetapkan" | Brief: daftar riset hanya bahan awal, agent tidak boleh mengarang. Banner "Versi pratinjau" tampil sampai `daftar_disahkan: true` |
| 2026-12-11 | Topik awal per buku AB1 diisi sebagai label sementara | Agar filter topik bisa diuji; pengelola wajib meninjau |
| 2026-12-11 | Sampul tipografi buatan sendiri (6 variasi hitam-putih) | Brief: sampul asli hanya bila diizinkan |
| 2026-12-11 | Lapor kesalahan: formulir → WhatsApp → email (yang pertama diisi) | Brief: tautan ke formulir atau WhatsApp pengelola; kontak belum ada, tombol tersembunyi sampai diisi |
| 2026-12-11 | `astro check` tidak dipasang | `@astrojs/check` 0.9.12 gagal memuat modul `astro2tsx` (wasm) di lingkungan ini; validasi skema konten tetap jalan saat `npm run build` |
