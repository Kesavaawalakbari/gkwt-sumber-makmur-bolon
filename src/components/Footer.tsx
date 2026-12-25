import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import logo from '../assets/logo-gkwt.webp'
import { nav } from '../data/site'
import { useSite } from '../lib/cms'
import Placeholder from './Placeholder'

export default function Footer() {
  const site = useSite()
  return (
    <footer className="bg-forest-dark text-white/85">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="" width={350} height={304} loading="lazy" className="h-14 w-auto rounded-md bg-cream p-1" />
            <div>
              <p className="font-display text-xl font-semibold text-white">{site.name}</p>
              <p className="text-xs text-white/70">Gabungan Kelompok Wanita Tani</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{site.tagline}. Komunitas perempuan tani yang menghijaukan lingkungan lewat urban farming, hidroponik, rumah bibit, dan bank sampah.</p>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-white">Navigasi</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="transition hover:text-white hover:underline">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-white">Sekretariat KWT Sumber Lestari 1</h2>
          <p className="mt-4 flex gap-2 text-sm leading-relaxed"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{site.address}</p>
          <p className="mt-3 text-sm">
            WhatsApp: {site.whatsapp ? <a className="underline" href={`https://wa.me/${site.whatsapp}`}>+{site.whatsapp}</a> : <Placeholder>belum diisi</Placeholder>}
          </p>
          <p className="mt-2 text-sm">
            Email: {site.email ? <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> : <Placeholder>belum diisi</Placeholder>}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {site.fullName}. Seluruh foto adalah dokumentasi asli GKWT.
        <span aria-hidden="true"> · </span>
        <a href="https://gkwt-sumber-makmur.sanity.studio" target="_blank" rel="noreferrer" className="underline transition hover:text-white">Login admin</a>
      </div>
    </footer>
  )
}
