# Website GKWT Sumber Makmur

Vite + React + TypeScript + Tailwind CSS + Lucide icons + React Router.

## Menjalankan
```bash
npm install
npm run dev       # pengembangan, http://localhost:5173
npm run build     # hasil produksi di dist/
npm run preview   # uji hasil build
```
Hosting statis: `public/_redirects` (Netlify) dan `vercel.json` sudah menangani rute SPA.

## Struktur
- `src/pages` halaman (Home, Profil, Program, Galeri, Kegiatan, Kontak)
- `src/components` komponen reusable (Header, Footer, Lightbox, ProgramModal, Photo, ...)
- `src/data` semua konten: `site.ts` (identitas & kontak), `programs.ts`, `gallery.ts`, `news.ts`, `images.ts`
- `src/assets/photos` foto asli (WebP, maks 1600px)
- Warna & font: `tailwind.config.js`, `src/index.css`

## Memperbarui konten
- **Kontak**: isi `contactPerson`, `whatsapp` (mis. `6281234567890`), `email` di `src/data/site.ts`. Penanda "belum diisi" otomatis berganti tautan.
- **Foto baru**: simpan (disarankan WebP, lebar maks 1600px) di `src/assets/photos`, daftarkan di `src/data/images.ts`, lalu tambahkan satu objek di `src/data/gallery.ts` (kategori + keterangan). Foto Rumah Bibit: isi `photo` pada program `rumah-bibit` di `programs.ts`.
- **Kegiatan/berita**: edit `src/data/news.ts` dan hapus `placeholder: true`.
- **Profil** (visi, misi, tahun berdiri, ketua, dll.): edit penanda kuning di `src/pages/Profil.tsx`.

## Perlu dikonfirmasi pengurus
Visi, misi, tujuan, sejarah, tahun berdiri, ketua, jumlah anggota, legalitas; narahubung, WhatsApp, email; foto Rumah Bibit dan kegiatan masyarakat; detail tiap program (jadwal, jenis tanaman, dll.); titik peta yang tepat; konten kegiatan/berita nyata.
