import type { Photo } from './images'

// SEMUA ITEM DI BAWAH ADALAH CONTOH (placeholder). Ganti dengan kegiatan nyata dan hapus `placeholder: true`.
export const newsCategories = ['Pelatihan', 'Panen', 'Lingkungan', 'Acara Warga'] as const
export type NewsCategory = (typeof newsCategories)[number]

export interface NewsItem {
  id: string
  category: NewsCategory
  title: string
  date: string // teks bebas, mis. "12 Mei 2026"
  summary: string
  photo?: Photo | null
  placeholder?: boolean
}

export const news: NewsItem[] = [
  { id: 'n1', category: 'Pelatihan', title: 'Judul pelatihan pertanian', date: '[Tanggal belum diisi]', summary: 'Ringkasan pelatihan pertanian atau urban farming bagi anggota. Ganti dengan informasi kegiatan sebenarnya.', placeholder: true },
  { id: 'n2', category: 'Panen', title: 'Judul kegiatan panen', date: '[Tanggal belum diisi]', summary: 'Ringkasan kegiatan panen sayuran hidroponik atau kebun. Ganti dengan informasi kegiatan sebenarnya.', placeholder: true },
  { id: 'n3', category: 'Lingkungan', title: 'Judul program lingkungan', date: '[Tanggal belum diisi]', summary: 'Ringkasan program lingkungan seperti pengelolaan Bank Sampah atau penghijauan. Ganti dengan informasi sebenarnya.', placeholder: true },
  { id: 'n4', category: 'Acara Warga', title: 'Judul acara warga', date: '[Tanggal belum diisi]', summary: 'Ringkasan acara bersama warga atau kunjungan. Ganti dengan informasi kegiatan sebenarnya.', placeholder: true },
]
