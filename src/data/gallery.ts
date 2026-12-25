import { photos, type Photo } from './images'

export const galleryCategories = [
  'Urban Farming',
  'Hidroponik',
  'Rumah Bibit',
  'Bank Sampah',
  'Kebun Produktif',
  'Kegiatan Masyarakat',
] as const
export type GalleryCategory = (typeof galleryCategories)[number]

export interface GalleryItem {
  id: string
  category: GalleryCategory
  also?: GalleryCategory[] // kategori tambahan
  caption: string
  photo: Photo
  position?: string
}

// Tambah foto baru: cukup tambahkan satu objek di bawah ini.
export const gallery: GalleryItem[] = [
  { id: 'kebun-vertikal', category: 'Urban Farming', caption: 'Kebun vertikal dengan tanaman hias dan sayuran di dinding', photo: photos.kebunVertikal },
  { id: 'hidroponik', category: 'Hidroponik', caption: 'Instalasi hidroponik selada KWT Sumber Lestari 1', photo: photos.hidroponik },
  { id: 'rumah-bibit-tomat', category: 'Rumah Bibit', caption: 'Tanaman tomat di Rumah Bibit', photo: photos.rumahBibitTomat },
  { id: 'rumah-bibit-bangunan', category: 'Rumah Bibit', caption: 'Bangunan Rumah Bibit dengan papan "Rumah Bibit GKWT Sumber Makmur"', photo: photos.rumahBibitBangunan },
  { id: 'semai-selada', category: 'Hidroponik', also: ['Kegiatan Masyarakat'], caption: 'Anggota menyemai bibit selada hidroponik', photo: photos.semaiSelada },
  { id: 'bank-sampah', category: 'Bank Sampah', caption: 'Area penyimpanan Bank Sampah di sekretariat', photo: photos.bankSampah },
  { id: 'bank-sampah-mekanisme', category: 'Bank Sampah', caption: 'Papan mekanisme Bank Sampah', photo: photos.bankSampahMekanisme },
  { id: 'kacang-panjang', category: 'Kebun Produktif', caption: 'Kebun kacang panjang dan pohon pepaya berbuah', photo: photos.kacangPanjang, position: '50% 35%' },
  { id: 'anggota-sumber-lestari-1', category: 'Kegiatan Masyarakat', caption: 'Foto bersama anggota KWT Sumber Lestari 1', photo: photos.anggotaSumberLestari1, position: '50% 40%' },
]
