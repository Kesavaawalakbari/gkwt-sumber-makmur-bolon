import { defineField, defineType } from 'sanity'

// Kolom yang dikosongkan memakai nilai bawaan di src/data/site.ts.
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Profil dan kontak',
  type: 'document',
  fields: [
    defineField({ name: 'tagline', title: 'Slogan', type: 'string' }),
    defineField({ name: 'address', title: 'Alamat sekretariat', type: 'text', rows: 3 }),
    defineField({ name: 'mapsQuery', title: 'Koordinat peta', type: 'string', description: 'Dari Google Maps, contoh: -7.5355126,110.7265123' }),
    defineField({ name: 'contactPerson', title: 'Nama narahubung', type: 'string' }),
    defineField({
      name: 'whatsapp',
      title: 'Nomor WhatsApp',
      type: 'string',
      description: 'Format internasional tanpa tanda +, contoh: 6281234567890',
      validation: (r) => r.regex(/^\d{8,15}$/, { name: 'angka' }).error('Isi angka saja, tanpa spasi atau +. Contoh: 6281234567890'),
    }),
    defineField({ name: 'email', title: 'Email', type: 'string', validation: (r) => r.email() }),
    defineField({ name: 'instagram', title: 'Instagram', type: 'string' }),
  ],
  preview: { prepare: () => ({ title: 'Profil dan kontak' }) },
})
