import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import type { Program } from '../data/programs'
import Photo from './Photo'
import PhotoSoon from './PhotoSoon'
import Placeholder from './Placeholder'

export default function ProgramModal({ program, onClose }: { program: Program; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', esc)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', esc)
      prev?.focus()
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-0 sm:items-center sm:p-6" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="program-title" onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-cream shadow-2xl sm:rounded-3xl">
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Tutup detail program"
          className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-forest shadow transition hover:bg-white">
          <X className="h-5 w-5" />
        </button>
        {program.photo
          ? <Photo photo={program.photo} position={program.position} className="aspect-[16/9] w-full" />
          : <PhotoSoon className="aspect-[16/9] w-full" label="Foto rumah bibit menyusul" />}
        <div className="p-6 sm:p-9">
          <h2 id="program-title" className="text-3xl font-semibold text-forest">{program.title}</h2>
          <div className="mt-4 space-y-3 leading-relaxed text-ink/80">
            {program.detail.map((p) => <p key={p}>{p}</p>)}
          </div>
          {program.extra && (
            <figure className="mt-6">
              <Photo photo={program.extra.photo} className="aspect-[4/3] w-full rounded-2xl" sizes="700px" />
              <figcaption className="mt-2 text-sm text-ink/65">{program.extra.caption}</figcaption>
            </figure>
          )}
          <ul className="mt-5 flex flex-wrap gap-2">
            {program.highlights.map((h) => <li key={h} className="rounded-full bg-sage px-3.5 py-1.5 text-sm font-medium text-forest">{h}</li>)}
          </ul>
          {program.todo && (
            <div className="mt-6 rounded-2xl border border-dashed border-amber-600/40 bg-amber-50 p-4 text-sm text-amber-900">
              <Placeholder>Perlu dilengkapi pengurus</Placeholder>
              <p className="mt-2">{program.todo}</p>
            </div>
          )}
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/galeri" className="btn btn-primary">Lihat galeri</Link>
            <button type="button" onClick={onClose} className="btn btn-outline">Tutup</button>
          </div>
        </div>
      </div>
    </div>
  )
}
