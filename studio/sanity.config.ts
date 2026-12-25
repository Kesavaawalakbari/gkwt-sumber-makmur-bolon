import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './schemaTypes'

// Project ID bukan rahasia, jadi aman ditulis langsung di sini.
const projectId = '6ej9y1tf'
const dataset = 'production'

export default defineConfig({
  name: 'default',
  title: 'GKWT Sumber Makmur',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Konten website')
          .items([
            // "Profil dan kontak" hanya boleh satu dokumen, jadi dibuka langsung tanpa daftar.
            S.listItem().title('Profil dan kontak').id('siteSettings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.divider(),
            S.documentTypeListItem('newsItem').title('Berita dan kegiatan'),
            S.documentTypeListItem('galleryItem').title('Foto galeri'),
            S.divider(),
            S.documentTypeListItem('program').title('Program'),
            S.documentTypeListItem('structure').title('Struktur pengurus'),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    // Cegah pembuatan dokumen "Profil dan kontak" kedua.
    templates: (templates) => templates.filter(({ schemaType }) => schemaType !== 'siteSettings'),
  },
  document: {
    actions: (prev, { schemaType }) => (schemaType === 'siteSettings' ? prev.filter(({ action }) => action !== 'delete' && action !== 'duplicate') : prev),
  },
})
