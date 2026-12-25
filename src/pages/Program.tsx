import { useState } from 'react'
import PageHero from '../components/PageHero'
import ProgramCard from '../components/ProgramCard'
import ProgramModal from '../components/ProgramModal'
import type { Program as P } from '../data/programs'
import { usePrograms } from '../lib/cms'
import { useSeo } from '../hooks/useSeo'

export default function Program() {
  const { data: programs } = usePrograms()
  useSeo('Program Unggulan', 'Program unggulan GKWT Sumber Makmur: urban farming, hidroponik, tanaman rambat, rumah bibit, bank sampah, dan kebun kacang panjang.')
  const [active, setActive] = useState<P | null>(null)
  return (
    <>
      <PageHero eyebrow="Program unggulan" title="Kegiatan kami untuk lingkungan yang lebih hijau" text="Pilih salah satu program untuk melihat penjelasan lengkapnya." />
      <section className="section">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => <ProgramCard key={p.slug} program={p} onOpen={setActive} />)}
        </div>
      </section>
      {active && <ProgramModal program={active} onClose={() => setActive(null)} />}
    </>
  )
}
