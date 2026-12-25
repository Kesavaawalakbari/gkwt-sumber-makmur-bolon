import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryItem } from '../data/gallery'

interface Props { items: GalleryItem[]; index: number; onClose: () => void; onChange: (i: number) => void }

export default function Lightbox({ items, index, onClose, onChange }: Props) {
  const item = items[index]
  const closeRef = useRef<HTMLButtonElement>(null)
  const many = items.length > 1
  const prev = () => onChange((index - 1 + items.length) % items.length)
  const next = () => onChange((index + 1) % items.length)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = ''; opener?.focus() }
  }, [])
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (many && e.key === 'ArrowLeft') prev()
      if (many && e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  })

  const btn = 'absolute rounded-full bg-white/15 p-3 text-white transition hover:bg-white/30'
  return (
    <div role="dialog" aria-modal="true" aria-label="Pratinjau foto" className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4" onClick={onClose}>
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Tutup pratinjau" className={`${btn} right-4 top-4`}><X className="h-6 w-6" /></button>
      {many && <button type="button" onClick={(e) => { e.stopPropagation(); prev() }} aria-label="Foto sebelumnya" className={`${btn} left-3 top-1/2 -translate-y-1/2`}><ChevronLeft className="h-6 w-6" /></button>}
      {many && <button type="button" onClick={(e) => { e.stopPropagation(); next() }} aria-label="Foto berikutnya" className={`${btn} right-3 top-1/2 -translate-y-1/2`}><ChevronRight className="h-6 w-6" /></button>}
      <figure className="flex max-h-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <img src={item.photo.src} alt={item.photo.alt} className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain" />
        <figcaption className="mt-4 text-center text-white">
          <p className="font-medium">{item.caption}</p>
          <p className="mt-1 text-sm text-white/65">{item.category} · {index + 1} dari {items.length}</p>
        </figcaption>
      </figure>
    </div>
  )
}
