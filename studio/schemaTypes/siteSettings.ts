import { defineField, defineType } from 'sanity'

// Kolom yang dikosongkan memakai nilai bawaan di src/data/site.ts.
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Profil dan kontak',
  type: 'document',
  groups: [
    { name: 'kontak', title: 'Kontak', default: true },
    { name: 'profil', title: 'Isi halaman Profil' },
  ],
  fields: [
    defineField({ name: 'tagline', title: 'Slogan', type: 'string', group: 'kontak' }),
    defineField({ name: 'address', title: 'Alamat sekretariat', type: 'text', rows: 3, group: 'kontak' }),
    defineField({ name: 'mapsQuery', title: 'Koordinat peta', type: 'string', group: 'kontak', description: 'Dari Google Maps, contoh: -7.5355126,110.7265123' }),
    defineField({ name: 'contactPerson', title: 'Nama narahubung', type: 'string', group: 'kontak' }),
    defineField({
      name: 'whatsapp',
      title: 'Nomor WhatsApp',
      type: 'string',
      group: 'kontak',
      description: 'Format internasional tanpa tanda +, contoh: 6281234567890',
      validation: (r) => r.regex(/^\d{8,15}$/, { name: 'angka' }).error('Isi angka saja, tanpa spasi atau +. Contoh: 6281234567890'),
    }),
    defineField({ name: 'email', title: 'Email', type: 'string', group: 'kontak', validation: (r) => r.email() }),
    defineField({ name: 'instagram', title: 'Instagram', type: 'string', group: 'kontak' }),
    defineField({ name: 'tahunBerdiri', title: 'Tahun berdiri', type: 'string', group: 'profil' }),
    defineField({ name: 'jumlahAnggota', title: 'Jumlah anggota', type: 'string', group: 'profil' }),
    defineField({ name: 'legalitas', title: 'Legalitas / SK', type: 'string', group: 'profil' }),
    defineField({ name: 'sejarah', title: 'Sejarah berdiri', type: 'text', rows: 6, group: 'profil' }),
    defineField({ name: 'visi', title: 'Visi', type: 'text', rows: 4, group: 'profil' }),
    defineField({ name: 'misi', title: 'Misi', type: 'text', rows: 6, group: 'profil', description: 'Tekan Enter untuk baris baru, satu misi per baris.' }),
    defineField({ name: 'tujuan', title: 'Tujuan organisasi', type: 'text', rows: 5, group: 'profil' }),
    defineField({ name: 'capaian', title: 'Capaian dan kontribusi', type: 'text', rows: 5, group: 'profil' }),
  ],
  preview: { prepare: () => ({ title: 'Profil dan kontak' }) },
})
