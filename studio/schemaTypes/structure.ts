import { defineField, defineType } from 'sanity'

const role = defineField({
  name: 'role',
  title: 'Jabatan',
  type: 'object',
  fields: [
    defineField({ name: 'role', title: 'Nama jabatan', type: 'string', description: 'Contoh: Ketua, Sekretaris, Sie. Humas', validation: (r) => r.required() }),
    defineField({ name: 'names', title: 'Nama pemegang jabatan', type: 'array', of: [{ type: 'string' }], description: 'Boleh lebih dari satu orang.' }),
  ],
  preview: {
    select: { title: 'role', names: 'names' },
    prepare: ({ title, names }) => ({ title, subtitle: (names ?? []).join(', ') }),
  },
})

export const structure = defineType({
  name: 'structure',
  title: 'Struktur pengurus',
  type: 'document',
  fields: [
    defineField({ name: 'label', title: 'Nama tab', type: 'string', description: 'Contoh: GKWT Sumber Makmur', validation: (r) => r.required() }),
    defineField({ name: 'title', title: 'Judul bagan', type: 'string', description: 'Contoh: Struktur Organisasi GKWT Sumber Makmur', validation: (r) => r.required() }),
    defineField({
      name: 'levels',
      title: 'Tingkatan bagan (dari atas ke bawah)',
      type: 'array',
      description: 'Satu tingkatan = satu baris di bagan. Jabatan dalam satu tingkatan tampil sejajar.',
      of: [
        {
          type: 'object',
          name: 'level',
          title: 'Tingkatan',
          fields: [defineField({ name: 'roles', title: 'Jabatan pada tingkatan ini', type: 'array', of: [role] })],
          preview: {
            select: { roles: 'roles' },
            prepare: ({ roles }) => ({ title: (roles ?? []).map((r: { role?: string }) => r.role).join(' · ') || 'Tingkatan kosong' }),
          },
        },
      ],
    }),
    defineField({ name: 'membersTitle', title: 'Judul daftar anggota (opsional)', type: 'string', initialValue: 'Anggota kelompok' }),
    defineField({ name: 'members', title: 'Daftar anggota kelompok (opsional)', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'order', title: 'Urutan tab (opsional)', type: 'number', description: 'Angka kecil tampil lebih dulu. Tab pertama menentukan "Ketua" di Profil.' }),
  ],
  preview: { select: { title: 'label', subtitle: 'title' } },
})
