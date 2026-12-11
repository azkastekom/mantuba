# Panel admin (`/admin`)

Panel admin memakai [Decap CMS](https://decapcms.org/): admin menyunting buku dan pengaturan lewat formulir, lalu Decap menyimpan perubahan sebagai commit ke repo GitHub. Situs dibangun ulang otomatis oleh hosting. Pembaca tetap tidak perlu login.

## Login admin dengan Google (Netlify)

1. Deploy situs di Netlify (lihat `DEPLOY.md`).
2. Netlify → **Site configuration → Identity** → **Enable Identity**.
3. **Registration preferences** → pilih **Invite only** (agar orang luar tidak bisa mendaftar).
4. **External providers** → **Add provider → Google**.
5. **Services → Git Gateway** → **Enable Git Gateway**.
6. **Identity → Invite users**: undang email Google tiap admin/editor.
7. Admin membuka `https://<domain>/admin/`, klik **Login with Google**.

## Alur draf → review → terbit

`publish_mode: editorial_workflow` aktif. Setiap perubahan masuk kolom **Draf**, lalu dipindah ke **Review**, lalu **Siap**, kemudian **Terbitkan**. Hanya ringkasan yang sudah diperiksa editor yang boleh diterbitkan dengan status *Tersedia*.

## Unggah gambar

Gambar yang diunggah lewat admin disimpan di `public/images/uploads/`. Sampul asli buku hanya dipakai bila kotak "Sampul sudah diizinkan pemegang hak" dicentang.

## Tanpa Netlify

Bila hosting lain (Vercel, Cloudflare Pages), ganti `backend` di `public/admin/config.yml` ke `name: github` + `repo: <pemilik>/mantuba` dan pasang OAuth proxy GitHub. Login admin lalu memakai akun GitHub, bukan Google.
