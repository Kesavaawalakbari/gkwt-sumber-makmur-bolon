import { useMemo, useState } from 'react'
import { Camera, Expand } from 'lucide-react'
import PageHero from '../components/PageHero'
import Photo from '../components/Photo'
import Lightbox from '../components/Lightbox'
import { galleryCategories } from '../data/gallery'
import { useGallery } from '../lib/cms'
import { useSeo } from '../hooks/useSeo'

export default function Galeri() {
  const { data: gallery, loading } = useGallery()
  useSeo('Galeri Kegiatan', 'Galeri foto asli KWT Sumber Lestari 1 (GKWT Sumber Makmur): urban farming, hidroponik, rumah bibit, bank sampah, dan kebun produktif.')
  const [cat, setCat] = useState<string>('Semua')
  const [open, setOpen] = useState<number | null>(null)
  const items = useMemo(() => (cat === 'Semua' ? gallery : gallery.filter((g) => g.category === cat || g.also?.includes(cat as never))), [cat, gallery])
  const count = (c: string) => (c === 'Semua' ? gallery.length : gallery.filter((g) => g.category === c || g.also?.includes(c as never)).length)

  return (
    <>
      <PageHero eyebrow="Galeri kegiatan" title="Dokumentasi lingkungan GKWT" text="Foto asli dari kebun, instalasi hidroponik, dan sekretariat KWT Sumber Lestari 1, anggota GKWT Sumber Makmur." />
      <section className="section">
        <div className="container-page">
          <div role="group" aria-label="Filter kategori foto" className="flex flex-wrap gap-2">
            {['Semua', ...galleryCategories].map((c) => (
              <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${cat === c ? 'bg-forest text-white' : 'bg-sage text-forest hover:bg-sage/70'}`}>
                {c} <span className="opacity-60">({count(c)})</span>
              </button>
            ))}
          </div>

          {loading ? (
            <p className="mt-12 text-center text-ink/70" role="status">Memuat foto…</p>
          ) : items.length === 0 ? (
            <div className="mt-12 flex flex-col items-center rounded-3xl border border-dashed border-forest/25 bg-sage-light px-6 py-16 text-center">
              <Camera className="h-10 w-10 text-forest/60" aria-hidden="true" />
              <p className="mt-4 text-lg font-semibold text-forest">Foto kategori {cat} belum tersedia</p>
              <p className="mt-1 text-sm text-ink/70">Foto akan ditambahkan lewat panel admin.</p>
            </div>
          ) : (
            <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
              {items.map((g) => (
                <li key={g.id} className="mb-4 break-inside-avoid">
                  <button type="button" onClick={() => setOpen(items.indexOf(g))} aria-label={`Perbesar foto: ${g.caption}`}
                    className="group relative block w-full overflow-hidden rounded-2xl bg-sage text-left">
                    <Photo photo={g.photo} className="h-auto w-full transition duration-500 group-hover:scale-[1.03]" sizes="(min-width:1024px) 360px, (min-width:640px) 50vw, 100vw" />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent p-4 pt-12 text-white opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                      <span><span className="block text-xs text-sage">{g.category}</span><span className="block text-sm font-medium">{g.caption}</span></span>
                      <Expand className="h-5 w-5 shrink-0" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      {open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
    </>
  )
}
