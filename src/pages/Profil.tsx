import { Link } from 'react-router-dom'
import { Compass, Handshake, IdCard, Target } from 'lucide-react'
import PageHero from '../components/PageHero'
import Photo from '../components/Photo'
import Placeholder from '../components/Placeholder'
import OrgChart from '../components/OrgChart'
import SectionHeading from '../components/SectionHeading'
import logo from '../assets/logo-gkwt.webp'
import { photos } from '../data/images'
import { useSite, useStructures } from '../lib/cms'
import { useSeo } from '../hooks/useSeo'

/** Teks dari panel admin; kosong = penanda "belum diisi". */
function Filled({ value, empty }: { value: string; empty: string }) {
  return value ? <p className="whitespace-pre-line leading-relaxed text-ink/80">{value}</p> : <Placeholder>{empty}</Placeholder>
}

export default function Profil() {
  const site = useSite()
  const { data: structures } = useStructures()
  const ketua = structures[0]?.levels.flat().find((r) => r.role === 'Ketua')?.names.join(', ')
  useSeo('Profil GKWT', 'Profil GKWT Sumber Makmur: tentang kami, visi dan misi, tujuan, peran dan kontribusi, serta identitas organisasi.')
  const identitas: [string, React.ReactNode][] = [
    ['Nama', site.fullName],
    ['Singkatan', 'GKWT Sumber Makmur'],
    ['Alamat sekretariat KWT Sumber Lestari 1', site.address],
    ['Tahun berdiri', site.tahunBerdiri || <Placeholder key="a">Belum diisi</Placeholder>],
    ['Ketua', ketua || <Placeholder key="b">Belum diisi</Placeholder>],
    ['Jumlah anggota', site.jumlahAnggota || <Placeholder key="c">Belum diisi</Placeholder>],
    ['Legalitas / SK', site.legalitas || <Placeholder key="d">Belum diisi</Placeholder>],
  ]
  return (
    <>
      <PageHero eyebrow="Profil GKWT" title="Mengenal Gabungan Kelompok Wanita Tani Sumber Makmur" text="Komunitas perempuan tani dari Desa Bolon, Colomadu, Karanganyar." />

      <section id="tentang" className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Tentang kami" title="Bertani, menghijaukan, dan berdaya bersama" />
            <p className="mt-5 leading-relaxed text-ink/80">GKWT Sumber Makmur adalah gabungan kelompok wanita tani yang berkegiatan di bidang pertanian dan lingkungan: urban farming, sayuran hidroponik, kebun tanaman rambat, rumah bibit, dan Bank Sampah.</p>
            <p className="mt-4 leading-relaxed text-ink/80">Kami ingin menghadirkan lingkungan yang lebih hijau, sehat, dan produktif sambil memperkuat peran perempuan dalam masyarakat.</p>
            <div className="mt-4"><Filled value={site.sejarah} empty="Sejarah berdiri dan latar belakang resmi belum diberikan pengurus" /></div>
          </div>
          <Photo photo={photos.bankSampahMekanisme} className="aspect-[4/3] w-full rounded-3xl shadow-soft" sizes="(min-width:1024px) 520px, 100vw" />
        </div>
      </section>

      <section id="visi-misi" className="section bg-sage-light">
        <div className="container-page grid gap-10 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-soft">
            <Compass className="h-8 w-8 text-fresh-dark" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-semibold text-forest">Visi</h2>
            <div className="mt-3"><Filled value={site.visi} empty="Visi resmi GKWT belum diberikan" /></div>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-soft">
            <Target className="h-8 w-8 text-fresh-dark" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-semibold text-forest">Misi</h2>
            <div className="mt-3"><Filled value={site.misi} empty="Misi resmi GKWT belum diberikan" /></div>
          </div>
        </div>
      </section>

      <section id="tujuan" className="section">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Tujuan organisasi" title="Arah kegiatan kami" />
            <div className="mt-4"><Filled value={site.tujuan} empty="Tujuan resmi organisasi belum diberikan" /></div>
            <p className="mt-4 text-sm text-ink/65">Berdasarkan kegiatan yang tampak, fokus GKWT meliputi pertanian perkotaan, kelestarian lingkungan, dan pemberdayaan perempuan.</p>
          </div>
          <div id="peran">
            <div className="flex items-center gap-3"><Handshake className="h-7 w-7 text-fresh-dark" aria-hidden="true" /><h2 className="text-2xl font-semibold text-forest">Peran dan kontribusi</h2></div>
            <ul className="mt-5 space-y-3 text-ink/80">
              <li className="border-l-2 border-fresh pl-4">Mengembangkan kebun produktif dan hidroponik di lingkungan warga.</li>
              <li className="border-l-2 border-fresh pl-4">Mengelola Bank Sampah di sekretariat.</li>
              <li className="border-l-2 border-fresh pl-4">Menyemai bibit lewat rumah bibit.</li>
            </ul>
            <div className="mt-4"><Filled value={site.capaian} empty="Capaian dan kontribusi resmi menunggu data pengurus" /></div>
          </div>
        </div>
      </section>

      <section id="pengurus" className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Struktur pengurus" title="Siapa saja yang menggerakkan GKWT" text="Susunan pengurus GKWT Sumber Makmur dan pengelola Bank Sampah." />
          <div className="mt-10"><OrgChart /></div>
        </div>
      </section>

      <section id="identitas" className="section bg-sage-light">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <div className="flex items-center gap-3 text-fresh-dark"><IdCard className="h-7 w-7" aria-hidden="true" /><p className="eyebrow">Identitas organisasi</p></div>
            <img src={logo} alt="Lambang GKWT Sumber Makmur: topi caping, padi, dan kapas" width={350} height={304} loading="lazy" className="mt-6 w-56 rounded-2xl bg-cream p-3" />
            <p className="mt-4 text-sm text-ink/65">Lambang diambil dari papan sekretariat GKWT.</p>
          </div>
          <dl className="divide-y divide-forest/10 rounded-3xl bg-white px-6 shadow-soft">
            {identitas.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="text-sm font-semibold text-forest">{k}</dt><dd className="text-ink/80">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="container-page mt-12 text-center"><Link to="/program" className="btn btn-primary">Lihat program unggulan</Link></div>
      </section>
    </>
  )
}
