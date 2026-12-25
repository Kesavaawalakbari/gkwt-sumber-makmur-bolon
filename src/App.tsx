import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { SiteProvider } from './lib/cms'
import Home from './pages/Home'
import Profil from './pages/Profil'
import Program from './pages/Program'
import Galeri from './pages/Galeri'
import Kegiatan from './pages/Kegiatan'
import Kontak from './pages/Kontak'
import NotFound from './pages/NotFound'

// Build pratinjau (VITE_PREVIEW=1) memakai MemoryRouter karena halaman dihosting di dalam frame.
const Router = import.meta.env.VITE_PREVIEW ? MemoryRouter : BrowserRouter

export default function App() {
  return (
    <Router>
      <SiteProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="profil" element={<Profil />} />
          <Route path="program" element={<Program />} />
          <Route path="galeri" element={<Galeri />} />
          <Route path="kegiatan" element={<Kegiatan />} />
          <Route path="kontak" element={<Kontak />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      </SiteProvider>
    </Router>
  )
}
