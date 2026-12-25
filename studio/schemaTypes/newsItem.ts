import { defineField, defineType } from 'sanity'

// Daftar kategori harus sama dengan newsCategories di src/data/news.ts.
export const newsCategories = ['Pelatihan', 'Panen', 'Lingkungan', 'Acara Warga']

export const newsItem = defineType({
  name: 'newsItem',
  title: 'Berita dan kegiatan',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Judul', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'category', title: 'Kategori', type: 'string', options: { list: newsCategories, layout: 'radio' }, validation: (r) => r.required() }),
    defineField({ name: 'date', title: 'Tanggal kegiatan', type: 'date', initialValue: () => new Date().toISOString().slice(0, 10), validation: (r) => r.required() }),
    defineField({ name: 'summary', title: 'Isi berita / ringkasan', type: 'text', rows: 6, validation: (r) => r.required() }),
    defineField({
      name: 'photo',
      title: 'Foto (boleh kosong)',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Deskripsi foto', type: 'string', description: 'Jelaskan isi foto singkat, untuk pembaca layar.' })],
    }),
  ],
  orderings: [{ title: 'Terbaru', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }],
  preview: { select: { title: 'title', subtitle: 'category', media: 'photo' } },
})
