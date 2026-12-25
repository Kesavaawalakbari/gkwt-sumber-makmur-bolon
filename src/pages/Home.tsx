import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, HeartHandshake, Leaf, Recycle, Sprout, Users, Wheat } from 'lucide-react'
import Photo from '../components/Photo'
import SectionHeading from '../components/SectionHeading'
import ProgramCard from '../components/ProgramCard'
import ProgramModal from '../components/ProgramModal'
import { photos } from '../data/images'
import type { Program } from '../data/programs'
import { useGallery, usePrograms, useSite } from '../lib/cms'
import { useSeo } from '../hooks/useSeo'

const pillars = [
  { icon: Users, title: 'Perempuan berdaya', text: 'Wadah bagi perempuan tani untuk belajar, berkarya, dan saling mendukung.' },
  { icon: Sprout, title: 'Pertanian berkelanjutan', text: 'Bercocok tanam di lahan terbatas dengan cara yang ramah lingkungan.' },
  { icon: Recycle, title: 'Lingkungan lestari', text: 'Sampah dipilah dan dikelola lewat Bank Sampah di sekretariat.' },
  { icon: Wheat, title: 'Ketahanan pangan', text: 'Sayur dan buah dari pekarangan sendiri untuk kebutuhan sehari-hari.' },
]

export default function Home() {
  useSeo('Beranda', 'GKWT Sumber Makmur, Gabungan Kelompok Wanita Tani di Desa Bolon, Colomadu, Karanganyar. Urban farming, hidroponik, rumah bibit, dan bank sampah.')
  const site = useSite()
  const { data: gallery } = useGallery()
  const { data: programs } = usePrograms()
  const marked = programs.filter((p) => p.featured)
  const featured = (marked.length ? marked : programs).slice(0, 3)
  const [active, setActive] = useState<Program | null>(null)

  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[min(88vh,50rem)] items-end overflow-hidden bg-forest-dark">
        <Photo photo={photos.kebunVertikal} eager position="60% 50%" className="absolute inset-0 -z-10 h-full w-full" sizes="100vw" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-dark/90 via-forest-dark/45 to-forest-dark/20 sm:bg-gradient-to-r sm:from-forest-dark/85 sm:via-forest-dark/45 sm:to-transparent" />
        <div className="container-page pb-16 pt-36 sm:pb-24">
          <p className="eyebrow !text-sage">Gabungan Kelompok Wanita Tani · Colomadu, Karanganyar</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1.1] text-white sm:text-6xl">Bersama Membangun Lingkungan Hijau dan Mandiri</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
            {site.name} adalah komunitas perempuan tani yang menghijaukan lingkungan lewat urban farming, hidroponik, rumah bibit, dan pengelolaan sampah.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/profil" className="btn btn-light">Mengenal GKWT</Link>
            <Link to="/program" className="btn btn-ghost-light">Lihat Kegiatan <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* PENGANTAR */}
      <section className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <Photo photo={photos.hidroponik} sizes="(min-width:1024px) 520px, 100vw" className="aspect-[4/3] w-full rounded-3xl shadow-soft" />
            <div className="absolute -bottom-6 right-4 hidden max-w-[15rem] rounded-2xl bg-forest p-5 text-white shadow-soft sm:block">
              <Leaf className="h-6 w-6 text-sage" aria-hidden="true" />
              <p className="mt-2 font-display text-lg leading-snug">Hijaukan lingkungan menuju hidup sehat</p>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Tentang kami" title="Perempuan tani yang menumbuhkan kebun dan kebersamaan" />
            <p className="mt-5 leading-relaxed text-ink/80">
              GKWT Sumber Makmur adalah singkatan dari Gabungan Kelompok Wanita Tani Sumber Makmur, berkantor di Desa Bolon, Kecamatan Colomadu, Kabupaten Karanganyar.
            </p>
            <p className="mt-4 leading-relaxed text-ink/80">
              Kegiatan kami mencakup urban farming, sayuran hidroponik, kebun tanaman rambat, rumah bibit, dan Bank Sampah, semuanya untuk lingkungan yang lebih hijau, sehat, dan produktif.
            </p>
            <Link to="/profil" className="btn btn-primary mt-8">Baca profil lengkap <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* PROGRAM */}
      <section className="section bg-sage-light">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Program unggulan" title="Dari kebun, bibit, hingga bank sampah" />
            <Link to="/program" className="btn btn-outline">Semua program <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featured.map((p) => <ProgramCard key={p.slug} program={p} onOpen={setActive} />)}
          </div>
        </div>
      </section>

      {/* GALERI */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Galeri" title="Sekilas lingkungan GKWT" text="Semua foto adalah dokumentasi asli dari sekretariat KWT Sumber Lestari 1, anggota GKWT Sumber Makmur." />
            <Link to="/galeri" className="btn btn-outline">Buka galeri <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 md:grid-cols-4">
            {gallery.slice(0, 5).map((g, i) => (
              <Link key={g.id} to="/galeri" className={`group relative overflow-hidden rounded-2xl ${i === 0 ? 'col-span-2 row-span-2' : ''}`} aria-label={`${g.caption}, buka galeri`}>
                <Photo photo={g.photo} position={g.position} className="h-full w-full transition duration-500 group-hover:scale-105" sizes="(min-width:768px) 25vw, 50vw" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-3 text-xs font-medium text-white sm:p-4 sm:text-sm">{g.category}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MISI LINGKUNGAN */}
      <section className="section bg-forest text-white">
        <div className="container-page">
          <SectionHeading light eyebrow="Lingkungan dan pemberdayaan" title="Hijau, sehat, dan mandiri bersama masyarakat" text="Setiap kebun dan setiap sampah yang terpilah adalah langkah kecil untuk lingkungan yang lebih baik." />
          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div key={title} className="border-t border-white/25 pt-6">
                <Icon className="h-7 w-7 text-fresh" aria-hidden="true" />
                <h3 className="mt-4 font-sans text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AJAKAN */}
      <section className="section">
        <div className="container-page flex flex-col items-center text-center">
          <HeartHandshake className="h-10 w-10 text-fresh-dark" aria-hidden="true" />
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold text-forest sm:text-4xl">Ingin berkunjung atau berkolaborasi?</h2>
          <p className="mt-4 max-w-xl text-ink/75">Sekretariat KWT Sumber Lestari 1 berada di {site.address}. Hubungi kami untuk kunjungan, pelatihan, atau kerja sama.</p>
          <Link to="/kontak" className="btn btn-primary mt-8">Hubungi GKWT</Link>
        </div>
      </section>

      {active && <ProgramModal program={active} onClose={() => setActive(null)} />}
    </>
  )
}
