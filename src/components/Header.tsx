import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo-gkwt.webp'
import { nav, site } from '../data/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const solid = scrolled || open || pathname !== '/'

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [open])

  const link = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      solid
        ? isActive ? 'bg-sage text-forest' : 'text-ink/80 hover:bg-sage-light hover:text-forest'
        : isActive ? 'bg-white/20 text-white' : 'text-white/90 hover:bg-white/15'
    }`

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition duration-300 ${solid ? 'bg-cream/95 shadow-sm backdrop-blur' : 'bg-transparent'}`}>
      <div className="container-page flex h-[4.5rem] items-center justify-between">
        <Link to="/" className="flex items-center gap-3" aria-label={`${site.name}, ke beranda`}>
          <img src={logo} alt="" width={350} height={304} className="h-11 w-auto rounded-md bg-cream p-0.5" />
          <span className="leading-tight">
            <span className={`block font-display text-lg font-semibold ${solid ? 'text-forest' : 'text-white'}`}>GKWT</span>
            <span className={`block text-xs font-medium tracking-wide ${solid ? 'text-ink/70' : 'text-white/85'}`}>Sumber Makmur</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          className={`rounded-full p-2.5 lg:hidden ${solid ? 'text-forest hover:bg-sage' : 'text-white hover:bg-white/15'}`}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigasi seluler" className="border-t border-sage bg-cream lg:hidden">
          <ul className="container-page flex flex-col gap-1 py-4">
            {nav.map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  end={n.to === '/'}
                  className={({ isActive }) => `block rounded-xl px-4 py-3 text-base font-medium ${isActive ? 'bg-sage text-forest' : 'text-ink hover:bg-sage-light'}`}
                >
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
