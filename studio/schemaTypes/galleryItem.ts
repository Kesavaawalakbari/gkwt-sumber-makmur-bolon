import { defineField, defineType } from 'sanity'

// Daftar kategori harus sama dengan galleryCategories di src/data/gallery.ts.
export const galleryCategories = ['Urban Farming', 'Hidroponik', 'Rumah Bibit', 'Bank Sampah', 'Kebun Produktif', 'Kegiatan Masyarakat']

export const galleryItem = defineType({
  name: 'galleryItem',
  title: 'Foto galeri',
  type: 'document',
  fields: [
    defineField({ name: 'image', title: 'Foto', type: 'image', options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({ name: 'caption', title: 'Keterangan foto', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'category', title: 'Kategori', type: 'string', options: { list: galleryCategories }, validation: (r) => r.required() }),
    defineField({ name: 'also', title: 'Kategori tambahan (opsional)', type: 'array', of: [{ type: 'string' }], options: { list: galleryCategories } }),
    defineField({ name: 'alt', title: 'Deskripsi foto (opsional)', type: 'string', description: 'Untuk pembaca layar. Kalau kosong, keterangan foto dipakai.' }),
    defineField({ name: 'position', title: 'Posisi pemotongan (opsional)', type: 'string', description: 'Contoh: 50% 35%. Biasanya dikosongkan.' }),
    defineField({ name: 'order', title: 'Urutan (opsional)', type: 'number', description: 'Angka kecil tampil lebih dulu. Kalau kosong, foto terbaru tampil paling awal.' }),
  ],
  preview: { select: { title: 'caption', subtitle: 'category', media: 'image' } },
})
