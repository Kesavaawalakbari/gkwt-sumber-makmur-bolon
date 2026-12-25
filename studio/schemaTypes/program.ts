import { defineField, defineType } from 'sanity'

// Pilihan ikon harus sama dengan Program['icon'] di src/data/programs.ts.
const icons = [
  { title: 'Tunas', value: 'sprout' },
  { title: 'Tetes air (hidroponik)', value: 'leaf' },
  { title: 'Bunga (tanaman rambat)', value: 'vine' },
  { title: 'Sekop (rumah bibit)', value: 'seedling' },
  { title: 'Daur ulang (bank sampah)', value: 'recycle' },
  { title: 'Padi (kebun)', value: 'bean' },
]

export const program = defineType({
  name: 'program',
  title: 'Program',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Nama program', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Kode alamat', type: 'slug', options: { source: 'title' }, description: 'Klik Generate. Dipakai internal, tidak tampil di website.', validation: (r) => r.required() }),
    defineField({ name: 'short', title: 'Deskripsi singkat (di kartu)', type: 'text', rows: 2, validation: (r) => r.required() }),
    defineField({ name: 'icon', title: 'Ikon', type: 'string', options: { list: icons }, initialValue: 'sprout', validation: (r) => r.required() }),
    defineField({
      name: 'photo',
      title: 'Foto utama',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Deskripsi foto', type: 'string' })],
    }),
    defineField({ name: 'position', title: 'Posisi pemotongan foto (opsional)', type: 'string', description: 'Contoh: 50% 35%. Biasanya dikosongkan.' }),
    defineField({ name: 'detail', title: 'Penjelasan lengkap', type: 'array', of: [{ type: 'text', rows: 4 }], description: 'Satu item = satu paragraf.' }),
    defineField({
      name: 'extraPhoto',
      title: 'Foto tambahan (opsional)',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Deskripsi foto', type: 'string' })],
    }),
    defineField({ name: 'extraCaption', title: 'Keterangan foto tambahan', type: 'string' }),
    defineField({ name: 'highlights', title: 'Poin singkat', type: 'array', of: [{ type: 'string' }], description: 'Tampil sebagai label kecil, contoh: Hemat lahan.' }),
    defineField({ name: 'todo', title: 'Catatan "perlu dilengkapi" (opsional)', type: 'text', rows: 2, description: 'Kalau diisi, tampil sebagai kotak kuning di website. Kosongkan kalau informasi sudah lengkap.' }),
    defineField({ name: 'featured', title: 'Tampilkan di Beranda', type: 'boolean', description: 'Maksimal 3 program yang tampil di Beranda.', initialValue: false }),
    defineField({ name: 'order', title: 'Urutan (opsional)', type: 'number', description: 'Angka kecil tampil lebih dulu.' }),
  ],
  orderings: [{ title: 'Urutan', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'short', media: 'photo' } },
})
