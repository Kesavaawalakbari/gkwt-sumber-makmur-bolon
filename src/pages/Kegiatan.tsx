import { useState } from 'react'
import { CalendarDays } from 'lucide-react'
import PageHero from '../components/PageHero'
import Photo from '../components/Photo'
import { newsCategories } from '../data/news'
import { useNews } from '../lib/cms'
import { useSeo } from '../hooks/useSeo'

export default function Kegiatan() {
  const { data: news, loading } = useNews()
  useSeo('Kegiatan dan Berita', 'Dokumentasi kegiatan GKWT Sumber Makmur: pelatihan pertanian, panen, program lingkungan, dan acara warga.')
  const [cat, setCat] = useState('Semua')
  const items = cat === 'Semua' ? news : news.filter((n) => n.category === cat)
  return (
    <>
      <PageHero eyebrow="Kegiatan dan berita" title="Cerita dari kebun dan lingkungan kami" text="Pelatihan, panen, program lingkungan, dan acara bersama warga akan didokumentasikan di sini." />
      <section className="section">
        <div className="container-page">
          {news.some((n) => n.placeholder) && (
            <div className="mb-10 rounded-2xl border border-dashed border-amber-600/40 bg-amber-50 p-5 text-sm text-amber-900">
              <strong>Konten contoh.</strong> Item di bawah adalah placeholder dan belum menggambarkan kegiatan nyata GKWT. Ganti lewat panel admin.
            </div>
          )}
          <div role="group" aria-label="Filter kategori kegiatan" className="flex flex-wrap gap-2">
            {['Semua', ...newsCategories].map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${cat === c ? 'bg-forest text-white' : 'bg-sage text-forest hover:bg-sage/70'}`}>{c}</button>
            ))}
          </div>
          {loading ? (
            <p className="mt-10 text-ink/70" role="status">Memuat kegiatan…</p>
          ) : items.length === 0 ? (
            <p className="mt-10 text-ink/70">Belum ada kegiatan{cat === 'Semua' ? '' : ` pada kategori ${cat}`}.</p>
          ) : (
          <ul className="mt-10 divide-y divide-forest/10 border-y border-forest/10">
            {items.map((n) => (
              <li key={n.id} className="grid gap-3 py-8 md:grid-cols-[12rem_1fr] md:gap-10">
                <div className="space-y-2">
                  <span className="inline-block rounded-full bg-sage px-3 py-1 text-xs font-semibold text-forest">{n.category}</span>
                  <p className="flex items-center gap-2 text-sm text-ink/65"><CalendarDays className="h-4 w-4" aria-hidden="true" />{n.date}</p>
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-forest">{n.title} {n.placeholder && <span className="placeholder-tag ml-1 align-middle">Contoh</span>}</h2>
                  <p className="mt-2 max-w-2xl whitespace-pre-line leading-relaxed text-ink/75">{n.summary}</p>
                  {n.photo && <Photo photo={n.photo} sizes="(min-width:768px) 640px, 100vw" className="mt-5 h-auto max-h-96 w-full max-w-2xl rounded-2xl" />}
                </div>
              </li>
            ))}
          </ul>
          )}
        </div>
      </section>
    </>
  )
}
