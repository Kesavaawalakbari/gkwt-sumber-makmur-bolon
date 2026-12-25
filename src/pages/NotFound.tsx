import { Link } from 'react-router-dom'
import { useSeo } from '../hooks/useSeo'
export default function NotFound() {
  useSeo('Halaman tidak ditemukan', 'Halaman yang Anda cari tidak ditemukan.')
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-3 text-4xl font-semibold text-forest">Halaman tidak ditemukan</h1>
      <Link to="/" className="btn btn-primary mt-8">Kembali ke beranda</Link>
    </section>
  )
}
