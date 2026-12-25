import { ExternalLink, Mail, MapPin, MessageCircle, UserRound } from 'lucide-react'
import PageHero from '../components/PageHero'
import Placeholder from '../components/Placeholder'
import { useSite } from '../lib/cms'
import { useSeo } from '../hooks/useSeo'

function Row({ icon: Icon, label, children }: { icon: typeof Mail; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 py-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage text-forest"><Icon className="h-5 w-5" aria-hidden="true" /></span>
      <div><p className="text-sm font-semibold text-forest">{label}</p><div className="mt-1 text-ink/80">{children}</div></div>
    </div>
  )
}

export default function Kontak() {
  const site = useSite()
  const q = encodeURIComponent(site.mapsQuery)
  useSeo('Kontak', 'Hubungi GKWT Sumber Makmur di Desa Bolon, Colomadu, Karanganyar. Alamat sekretariat, kontak, dan lokasi di Google Maps.')
  return (
    <>
      <PageHero eyebrow="Kontak" title="Kunjungi dan hubungi kami" text="Kami terbuka untuk kunjungan, pelatihan, dan kerja sama." />
      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="divide-y divide-forest/10">
            <Row icon={MapPin} label="Alamat sekretariat KWT Sumber Lestari 1">{site.address}</Row>
            <Row icon={UserRound} label="Narahubung">{site.contactPerson || <Placeholder>Nama narahubung belum diisi</Placeholder>}</Row>
            <Row icon={MessageCircle} label="WhatsApp">
              {site.whatsapp
                ? <a className="font-medium text-forest underline" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">Chat via WhatsApp (+{site.whatsapp})</a>
                : <Placeholder>Nomor WhatsApp belum diisi</Placeholder>}
            </Row>
            <Row icon={Mail} label="Email">
              {site.email ? <a className="font-medium text-forest underline" href={`mailto:${site.email}`}>{site.email}</a> : <Placeholder>Alamat email belum diisi</Placeholder>}
            </Row>
          </div>
          <div>
            <div className="overflow-hidden rounded-3xl shadow-soft ring-1 ring-forest/10">
              <iframe title="Lokasi sekretariat KWT Sumber Lestari 1 di Google Maps" src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[22rem] w-full border-0 sm:h-[26rem]" />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noreferrer" className="btn btn-primary">Buka di Google Maps <ExternalLink className="h-4 w-4" /></a>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noreferrer" className="btn btn-outline">Petunjuk arah</a>
            </div>
            <p className="mt-4 text-sm text-ink/60">Titik peta mengacu pada koordinat lokasi sekretariat KWT Sumber Lestari 1, anggota GKWT Sumber Makmur.</p>
          </div>
        </div>
      </section>
    </>
  )
}
