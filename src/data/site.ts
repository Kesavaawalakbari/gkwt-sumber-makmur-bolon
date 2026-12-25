// Data identitas & kontak organisasi. Nilai kosong ('') = belum diisi → tampil sebagai penanda.
export const site = {
  name: 'GKWT Sumber Makmur',
  fullName: 'Gabungan Kelompok Wanita Tani Sumber Makmur',
  tagline: 'Bersama Membangun Lingkungan Hijau dan Mandiri',
  // Alamat sekretariat KWT Sumber Lestari 1 (anggota GKWT Sumber Makmur). Semula dari papan "Sekretariat GKWT Sumber Makmur" yang diberikan pengurus.
  address: 'Bolon RT 06 RW II, Desa Bolon, Kec. Colomadu, Kab. Karanganyar',
  // Titik koordinat sekretariat (dari Google Maps) — dipakai agar peta tepat di lokasi.
  mapsQuery: '-7.5355126,110.7265123',
  // ---- Isi bila sudah ada (kosong = tampil sebagai placeholder) ----
  contactPerson: '',
  whatsapp: '', // format internasional tanpa +, contoh: 6281234567890
  email: '',
  instagram: '',
  // ---- Isi halaman Profil (kosong = tampil sebagai penanda "belum diisi") ----
  tahunBerdiri: '',
  jumlahAnggota: '',
  legalitas: '',
  sejarah: '',
  visi: '',
  misi: '',
  tujuan: '',
  capaian: '',
}

export const nav = [
  { to: '/', label: 'Beranda' },
  { to: '/profil', label: 'Profil' },
  { to: '/program', label: 'Program' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/kegiatan', label: 'Kegiatan' },
  { to: '/kontak', label: 'Kontak' },
]
