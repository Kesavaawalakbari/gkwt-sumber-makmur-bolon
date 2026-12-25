import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <a href="#konten" className="sr-only z-50 rounded-full bg-white px-4 py-2 font-medium text-forest focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Lompat ke konten</a>
      <Header />
      <main id="konten"><Outlet /></main>
      <Footer />
    </>
  )
}
