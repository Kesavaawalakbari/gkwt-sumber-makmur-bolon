import { ArrowUpRight } from 'lucide-react'
import type { Program } from '../data/programs'
import Photo from './Photo'
import PhotoSoon from './PhotoSoon'
import ProgramIcon from './ProgramIcon'

export default function ProgramCard({ program, onOpen }: { program: Program; onOpen: (p: Program) => void }) {
  return (
    <button type="button" onClick={() => onOpen(program)} aria-haspopup="dialog"
      className="group flex flex-col overflow-hidden rounded-3xl bg-white text-left shadow-soft ring-1 ring-forest/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        {program.photo
          ? <Photo photo={program.photo} position={program.position} sizes="(min-width:1024px) 360px, (min-width:640px) 50vw, 100vw" className="h-full w-full transition duration-500 group-hover:scale-105" />
          : <PhotoSoon className="h-full w-full" />}
        <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-cream/95 text-forest"><ProgramIcon name={program.icon} className="h-5 w-5" /></span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-forest">{program.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">{program.short}</p>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-forest">Lihat detail <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
      </div>
    </button>
  )
}
